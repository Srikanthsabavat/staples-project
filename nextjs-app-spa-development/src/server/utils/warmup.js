'use strict';

const { IrisLog, AppConfig } = require('iris-node-common');

/**
 * Generic warmup service — mirrors the ele-app-lpd pattern for nextjs-app-spa.
 *
 * Hitting each critical page on localhost in a single step covers all warmup concerns:
 *   • Next.js page-bundle compilation  → eliminates slow first-render caused by cold JIT
 *   • DNS resolution                   → CoreDNS cache primed on first outbound call
 *   • HTTPS keep-alive pool bootstrap  → TCP/TLS handshake completed for downstream
 *                                        services (sessionIPA, CIS, Nephos)
 *   • In-memory / LRU caches           → OFL zipToFc + fcToRegion lists fetched from
 *                                        Azure Blob and cached before real traffic arrives
 *
 * Configuration (applicationConfig.warmUp in config files, e.g. azureqa.json):
 *   enabled        – master on/off switch (default false — must be explicitly enabled)
 *   criticalPages  – array of local routes to pre-compile (e.g. ["/?ls=1"])
 *   timeout        – total warmup budget in ms            (default 60 000)
 *   required       – throw on failure to block startup    (default false)
 *   pageTimeout    – per-page HTTP timeout in ms          (default 20 000)
 *   maxAttempts    – retry count for non-2xx responses    (default 3)
 *   retryDelayMs   – base retry back-off in ms;
 *                    actual delay = retryDelayMs × attemptNumber (default 2000)
 */
class WarmupService {
  constructor() {
    this.warmupComplete = false;
    this.warmupErrors = [];
  }

  /**
   * Pre-compile critical Next.js pages and prime downstream connection pools.
   * A 2xx response is required — non-2xx means the page's own rendering failed
   * (cold API, uninitialised cache, etc.) and we retry to give the upstream a
   * chance to initialise between attempts.
   *
   * @param {number} port  Local HTTP port to connect to.
   */
  async prewarmPages(port) {
    const axios = require('axios');
    const baseUrl = `http://localhost:${port || process.env.PORT || 3000}`;
    const startTime = Date.now();

    const warmUpCfg = (AppConfig.get('applicationConfig') || {}).warmUp || {};

    const criticalPages = warmUpCfg.criticalPages || [];
    const pageTimeout   = warmUpCfg.pageTimeout   || 20000;
    const maxAttempts   = warmUpCfg.maxAttempts   || 3;
    const retryDelayMs  = warmUpCfg.retryDelayMs  || 2000;

    if (!criticalPages.length) {
      IrisLog.warn(
        'NEXT_WARMUP_PAGES_SKIPPED_001',
        'No criticalPages configured under applicationConfig.warmUp.criticalPages — warmup skipped'
      );
      return { success: true, compiled: 0, total: 0, duration: 0 };
    }

    IrisLog.info('NEXT_WARMUP_PAGES_START_001', `Pre-compiling ${criticalPages.length} Next.js routes`, {
      pages: criticalPages,
      reason: 'Prime V8 JIT, keep-alive pools (sessionIPA/CIS), and OFL caches before real traffic'
    });

    const fetchPage = async (page) => {
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const res = await axios.get(`${baseUrl}${page}`, {
            timeout: pageTimeout,
            validateStatus: () => true,  // handle status ourselves
            headers: {
              Host:             'www.staples.com',
              'x-req-app-name': 'nextjs-app-spa-warmup',
              'user-agent':     'nextjs-app-spa-warmup/1.0',
              // Deterministic trace ID — easily filterable in Splunk
              'x-b3-traceid':   `warmup${Date.now().toString(16).padStart(12, '0')}`
            }
          });

          IrisLog.info('NEXT_WARMUP_PAGE_HIT_001', `${page} attempt ${attempt} → HTTP ${res.status}`, {
            page, attempt, status: res.status
          });

          if (res.status >= 200 && res.status < 300) {
            return { page, success: true, status: res.status, attempt };
          }

          if (attempt < maxAttempts) {
            await new Promise((r) => setTimeout(r, retryDelayMs * attempt));
          }
        } catch (err) {
          IrisLog.warn('NEXT_WARMUP_PAGE_ERR_001', `${page} attempt ${attempt} failed: ${err.message}`, {
            page, attempt, error: err.message
          });
          if (attempt < maxAttempts) {
            await new Promise((r) => setTimeout(r, retryDelayMs * attempt));
          } else {
            return { page, success: false, error: err.message };
          }
        }
      }
      return { page, success: false, error: `Non-2xx after ${maxAttempts} attempts` };
    };

    try {
      const results = await Promise.allSettled(criticalPages.map((page) => fetchPage(page)));

      const compiled = results.filter((r) => r.status === 'fulfilled' && r.value.success).length;
      const failed   = results.filter((r) => r.status === 'rejected' || (r.status === 'fulfilled' && !r.value.success));
      const duration = Date.now() - startTime;

      IrisLog.info('NEXT_WARMUP_PAGES_DONE_001', `Pre-compiled ${compiled}/${criticalPages.length} routes in ${duration}ms`, {
        compiled,
        total: criticalPages.length,
        duration,
        failures: failed.map((f) => f.value || f.reason)
      });

      return { success: compiled > 0, compiled, total: criticalPages.length, duration };
    } catch (err) {
      const duration = Date.now() - startTime;
      IrisLog.error('NEXT_WARMUP_PAGES_ERR_002', err, {
        message: 'Page pre-compilation failed',
        duration,
        error: err.message
      });
      return { success: false, error: err.message, duration };
    }
  }

  /**
   * Run the full warmup sequence.
   *
   * @param {Object} [options]
   * @param {number}  [options.port]     Port the server is listening on.
   * @param {boolean} [options.required] Override applicationConfig.warmUp.required.
   * @param {number}  [options.timeout]  Override applicationConfig.warmUp.timeout (ms).
   */
  async runWarmup({ port = null, required, timeout } = {}) {
    const startTime = Date.now();

    const warmUpCfg = (AppConfig.get('applicationConfig') || {}).warmUp || {};

    const isEnabled = warmUpCfg.enabled === true;
    if (!isEnabled) {
      IrisLog.warn('NEXT_WARMUP_SKIPPED_001', 'Warmup disabled via applicationConfig.warmUp.enabled — skipping');
      this.warmupComplete = true;
      return { success: true, duration: 0, skipped: true };
    }

    const isRequired    = required !== undefined ? required : (warmUpCfg.required || false);
    const warmupTimeout = timeout  !== undefined ? timeout  : (warmUpCfg.timeout  || 60000);

    IrisLog.info('NEXT_WARMUP_START_001', 'Starting pod warmup sequence', {
      required: isRequired,
      timeout: warmupTimeout
    });

    try {
      const warmupPromise = this.prewarmPages(port);

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Warmup timeout exceeded')), warmupTimeout)
      );

      const pagesResult = await Promise.race([warmupPromise, timeoutPromise]);
      const duration = Date.now() - startTime;

      this.warmupComplete = true;

      IrisLog.info('NEXT_WARMUP_COMPLETE_001', 'Pod warmup completed successfully', {
        duration,
        pagesPrecompiled: pagesResult.compiled,
        pagesTotalRoutes: pagesResult.total,
        errors: this.warmupErrors
      });

      return { success: true, duration, results: { pages: pagesResult } };

    } catch (err) {
      const duration = Date.now() - startTime;

      IrisLog.error('NEXT_WARMUP_FAILED_001', err, {
        message: 'Pod warmup failed',
        duration,
        required: isRequired,
        errors: this.warmupErrors
      });

      if (isRequired) {
        throw new Error(`Required warmup failed: ${err.message}`);
      }

      // Mark complete even on failure so the health gate is never permanently stuck.
      this.warmupComplete = true;
      return { success: false, duration, error: err.message };
    }
  }

  /**
   * Returns true once the warmup sequence has finished (success or non-required failure).
   */
  isReady() {
    return this.warmupComplete;
  }

  /**
   * Returns warmup status object for inclusion in health-probe responses.
   */
  getStatus() {
    return {
      ready: this.warmupComplete,
      errors: this.warmupErrors,
      timestamp: new Date().toISOString()
    };
  }
}

// Singleton — the same instance is shared between warmup.js and index.js
const warmupService = new WarmupService();

module.exports = warmupService;
