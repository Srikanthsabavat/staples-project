const express = require('express');
const next = require('next');
const path = require('path');
const http = require('http');
const cookieParser = require('cookie-parser');
const config = require('config');
const { fetchSiteData, getMockSiteData } = require('./utils/fetch-site-data');
const {
  headerFooterCacheClear,
  headerFooterAPIHandler,
  scheduleHeaderAdobeActivities
} = require('./middleware/hf-handlers');
const warmupService = require('./utils/warmup');
const {
  fetchContentSecurityPolicy,
  isHiTouchDomain
} = require('./utils/fetch-site-domain-config');
const {
  IrisAppInitializer,
  IrisAppUtility,
  IrisTokenHandler,
  IrisAppTenant,
  IrisAppDevice,
  IrisLog,
  AppConfig
} = require('iris-node-common');


const { APP_ENV, NODE_ENV = 'development', PORT = 3000 } = process.env;
const portNumber = IrisAppUtility.getHttpPortByEnv() || PORT;
const isLocalDev = NODE_ENV === 'development' || APP_ENV === 'local-prod';

// Tracks whether the server is fully ready (warmup complete).
// Used by /health/ready and the warmup gate middleware.
let isAppReady = false;

const app = next({
  dev: NODE_ENV === 'development'
});
const nextHandler = app.getRequestHandler();

const getUpgradeHandler = app.getUpgradeHandler?.bind(app);

// Define this on `global` so ecuf/common has access during SSR.
// Can't abstract this logic to ecuf/common because of NewRelic path dependencies
global.fetchSiteData = fetchSiteData;
global.getMockSiteData = getMockSiteData;
global.React = require('react');

// TODO: Understand static paths that this server needs to handle or avoid (e.g. fonts, favicon, etc.).
app.prepare().then(() => {
  const expressAppInstance = express();
  const rhel8Node18Config = AppConfig.get('rhel8Node18') || {};
  const createServerOptions = rhel8Node18Config.enable && rhel8Node18Config.createServerOptions != null
    ? rhel8Node18Config.createServerOptions
    : {};

  const server = http.createServer(createServerOptions, expressAppInstance);

  // Close keep-alive connections after N requests so ClusterIP (connection-level
  // load balancing) can redistribute traffic across pods. Unset / 0 leaves the
  // Node default (unlimited); only values in 1..1000 are applied.
  const rawMaxKeepAlive = process.env.MAX_KEEP_ALIVE_REQUESTS;
  if (rawMaxKeepAlive && rawMaxKeepAlive !== '0') {
    const maxKeepAliveRequests = Number(rawMaxKeepAlive);
    if (Number.isInteger(maxKeepAliveRequests) && maxKeepAliveRequests >= 1 && maxKeepAliveRequests <= 1000) {
      server.maxRequestsPerSocket = maxKeepAliveRequests;
    } else {
      IrisLog.warn(
        'NEXT_APP_MAX_KEEP_ALIVE_INVALID',
        'Ignoring MAX_KEEP_ALIVE_REQUESTS: must be an integer between 1 and 1000',
        { value: rawMaxKeepAlive }
      );
    }
  }

  // cookie parser to parse the request header cookies into req.cookies object
  expressAppInstance.use(cookieParser());

  // For local setup only
  if (isLocalDev) {
    // Creates Device ID & resolves tenant
    new IrisAppTenant(expressAppInstance);
    new IrisAppDevice(expressAppInstance);

    const createDomainProxy = require('../helpers/create-domain-proxy');

    // eslint-disable-next-line no-console
    console.log('Starting proxy to domain servers');
    createDomainProxy(expressAppInstance);
  }

  if (!isLocalDev) {
    // ── AKS readiness probe ──────────────────────────────────────────────────
    // /health/ready — 503 until warmup completes, then 200.
    // Configure your K8s readinessProbe to hit this endpoint.
    // /health/live  — always 200 while the process is alive (liveness probe).
    // These are registered BEFORE IrisAppInitializer so they take precedence.
    expressAppInstance.get('/health/ready', (req, res) => {
      const warmupStatus = warmupService.getStatus();
      if (isAppReady && warmupStatus.ready) {
        return res.status(200).json({
          status: 'ready',
          warmup: warmupStatus,
          timestamp: new Date().toISOString()
        });
      }
      return res.status(503).json({
        status: 'initializing',
        appReady: isAppReady,
        warmup: warmupStatus,
        timestamp: new Date().toISOString()
      });
    });

    expressAppInstance.get('/health/live', (req, res) => {
      res.status(200).json({ status: 'alive', timestamp: new Date().toISOString() });
    });

    // ── Warmup gate middleware ────────────────────────────────────────────────
    // Block real page requests with 503 until warmup is complete.
    // Allows through: localhost self-requests (warmup itself), HF API, static
    // assets, health routes, and cache-clear — everything that must work before
    // the pod is fully warm.
    expressAppInstance.use((req, res, next) => {
      if (isAppReady) return next();
      const { url } = req;
      const remoteIp = req.ip || req.socket?.remoteAddress || '';
      const isLocalRequest = remoteIp === '127.0.0.1' || remoteIp === '::1' || remoteIp === '::ffff:127.0.0.1';
      if (
        isLocalRequest ||
        url.startsWith('/_next/') ||
        url.startsWith('/health/') ||
        url === '/health' ||
        url === '/clearCache'
      ) {
        return next();
      }
      IrisLog.warn('NEXT_APP_WARMUP_GATE_001', 'Request received before warmup complete — returning 503', {
        url,
        isAppReady,
        warmupStatus: warmupService.getStatus()
      });
      return res.status(503).set('Retry-After', '15').json({
        status: 'initializing',
        message: 'Application is warming up, please retry shortly',
        timestamp: new Date().toISOString()
      });
    });

    // Initialize all the standard actions like traceId, deviceId and few other important things
    new IrisAppInitializer(expressAppInstance);

    // stand-up static asset endpoint for all lower qa envs and prod
    // Cache Control headers - http://expressjs.com/en/resources/middleware/serve-static.html
    const staticAssetEndpointOptions = { ...config.get('staticAssetEndpointOptions') };

    /**
     * By mounting this at /_next/static, we are creating a virtual file path.
     * The /_next/static directory does not exist. This maps the
     * non-existent file path to our actual static asset directory - /.next/static.
     */
    expressAppInstance.use('/_next/static',
      express.static(path.resolve(process.cwd(), '.next/static'), staticAssetEndpointOptions));

    // Potentially bad static asset request middleware
    expressAppInstance.all(['/_next/static/*', /\.(gif|jpe?g|tiff|png|ico|woff2?|eot|svg|js|css|jsp)$/],
      (req, res) => {
        // static asset request that wasn't handled by the express.static middleware
        // This is a bad/unfulfillable request - immediate 404
        res.status(404).send('Not found');
      }
    );
  }

  // This is to clear the node cache for header/footer which is stored for 1 hour :: RC
  expressAppInstance.delete('/clearCache', headerFooterCacheClear);

  // Common middleware to determine few req.locals for further evaluations
  expressAppInstance.use((req, res, next) => {
    // All Next JS requests are either page or non API requests (including /api/hf).
    // this is to avoid unwanted header sessionIPA updates by fetching session header document
    // IrisLog.debug('CHECK_HEADER_AKAMAI_TPS_CODE', 'Temporary log to check Akamai headers', {
    //   headers: IrisLog.pickHeaders(req),
    //   allHeaders: req.headers
    // });

    // This is to inform node-common to fetch sessionIPA header doc
    req['pages'] = true;
    req['locals'] = req.locals || {};
    req.locals['isHiTouchDomain'] = isHiTouchDomain(req);
    // Here fetches site-domain specific data for further usage in pages only
    if (!req.originalUrl.startsWith('/_next/api/')) {
      // Here fetches appropriate CSP settings based on environment, site
      req.locals['cspContent'] = fetchContentSecurityPolicy(req);
    }

    // ── Bot detection ─────────────────────────────────────────────────────────
    // Bot detection runs here in the Express chain (before nextHandler) because
    // Next.js Edge middleware does NOT execute under this custom server —
    // app.getRequestHandler() bypasses the middleware pipeline (verified: zero
    // middleware hits).
    //
    // Sets req.locals.isBot, which _app.js and _document.js read from
    // ctx.req.locals.isBot. Uses req.locals (consistent with isHiTouchDomain /
    // cspContent above) rather than a header: nothing consumes bot status as an
    // HTTP header or forwards it downstream, and req.locals is not client-settable
    // so it can't be spoofed and is never exposed on the response.
    const akamaiIsBot =
      req.headers['isbot'] === 'true' || req.headers['isBot'] === 'true';
    const skipAllJs = req.query && req.query.skipAllJsFiles === 'true';
    req.locals['isBot'] = akamaiIsBot || skipAllJs;

    next();
  });

  // IrisTokenHandler middleware handles session management
  expressAppInstance.use(IrisTokenHandler.middleware());

  expressAppInstance.use((req, res, next) => {
    //Use the routeId alreay set by iris-node-common, for guest users
    //get it from headers.
    req['routeId'] = req['routeId'] || req.headers['x-tps-code'];
    next();
  });
  //This method will look for adobe live activities Scheduled in Header
  scheduleHeaderAdobeActivities();
  // Route to fetch header/footer state. First is for backward compatibility
  expressAppInstance.get('/_next/api/hf/:siteDataConsumerName', headerFooterAPIHandler);
  expressAppInstance.get('/_next/api/hf/:siteDataConsumerName/*', headerFooterAPIHandler);

  // Page routes are GET/HEAD only.
  // Reject unsupported methods before they reach Next.js SSR.
  expressAppInstance.use((req, res, next) => {
    if (req.method === 'GET' || req.method === 'HEAD') {
      return next();
    }

    return res
      .status(405)
      .set('Allow', 'GET, HEAD')
      .send('Method Not Allowed');
  });

  expressAppInstance.all('*', (req, res) => nextHandler(req, res));

  // Disable X-Powered-By header for all Express server response headers
  expressAppInstance.disable('x-powered-by');

  const appStartupEnvVars = {
    NODE_APP_INSTANCE: process.env.NODE_APP_INSTANCE,
    NODE_CONFIG_ENV: process.env.NODE_CONFIG_ENV,
    NODE_ENV: process.env.NODE_ENV,
    ENV_REGION: process.env.ENV_REGION,
    maxRequestsPerSocket: server.maxRequestsPerSocket,
    port: portNumber,
    execArgv: process.execArgv,
    nodeOptions: process.env.NODE_OPTIONS,
    v8Version: process.versions.v8,
    nodeVersion: process.version
  };

  server.listen(portNumber, async (err) => {
    if (err) {
      throw err;
    }

    // Log CSP configuration at app startup
    const cspConfig = config.has('cspConfig') ? config.get('cspConfig', {}) : {};
    IrisLog.debug('NEXT_SITE_DATA_DEBUG', 'CSP content configuration loaded at app startup', {
      cspConfig: cspConfig
    });

    // eslint-disable-next-line no-console
    console.log(`> Ready on port - ${portNumber}`);
    IrisLog.info(
      'NEXT_APP_START_SUCCESS',
      `Application started with HTTP & listening on port: ${portNumber}`,
      { ...appStartupEnvVars }
    );

    // Run warmup sequence.
    // /health/ready returns 503 and the gate middleware blocks page requests
    // until this completes (or the timeout budget is exhausted).
    try {
      IrisLog.info(
        'NEXT_APP_WARMUP_START_001',
        `Starting warmup sequence after server is listening on port: ${portNumber}`,
        { ...appStartupEnvVars }
      );
      await warmupService.runWarmup({ port: portNumber });
    } catch (warmupErr) {
      IrisLog.warn(
        'NEXT_APP_WARMUP_WARNING_001',
        'Warmup completed with errors — app will continue', {
          error: warmupErr.message,
          stack: warmupErr.stack,
          envVars: appStartupEnvVars
        });
    }

    // Mark app ready — unblocks /health/ready and the gate middleware.
    isAppReady = true;

    // Signal PM2 (VMSS) that the process is ready.
    // In AKS, process.send is a no-op; readiness is gated by /health/ready.
    process.send = process.send || function () {};
    process.send('ready');

    IrisLog.info(
      'NEXT_APP_READY_001',
      'Application fully ready to accept traffic',
      { ...appStartupEnvVars }
    );
  });

  if (getUpgradeHandler) {
    const upgrade = getUpgradeHandler();
    server.on('upgrade', (req, socket, head) => {
      // Let Next handle all of its websocket endpoints
      if (req.url.startsWith('/_next/webpack-hmr')) {
        return upgrade(req, socket, head);
      }
      socket.destroy(); // or handle your own ws paths
    });
  }

  server.on('error', (error) => {
    IrisLog.fatal('NEXT_APP_START_ERR', error,
      {
        msg: `Unable to start the HTTP app with port: ${portNumber}`,
        errorMessage: error.message,
        errorStack: error.stack,
        envVars: appStartupEnvVars
      });
    process.exit(1);
  });
});

process.on('message', (packet) => {
  IrisLog.info('NEXT_HF_CACHE_CLEAR_REQ_001', 'Message received to clear cache', {
    packet
  });
  if (packet && packet.data && packet.data.message && packet.data.message === 'cacheClear') {
    headerFooterCacheClear();
  }
});

process.on('SIGUSR2', () => {
  IrisLog.info('NEXT_HF_AKS_CACHE_CLEAR_REQ_001', 'Message received to clear cache with SIGUSR2 - AKS');
  headerFooterCacheClear();
});
