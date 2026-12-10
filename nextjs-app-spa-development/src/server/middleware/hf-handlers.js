const contentServiceSupport = require('@euf/ele-hf/lib/contentServiceSupport').default;
const { IrisLog, TokenKey, IrisTenantId, IrisStoreId, isStrictLoggedInRequest } = require('iris-node-common');
const { fetchSiteData } = require('../utils/fetch-site-data');
const querystring = require('querystring');

/**
 * The method to clear the in-memory cached HF data
 * @return {Promise<void>}
 */
const headerFooterCacheClear = async () => {
  try {
    // Here calls the clear cache utility from contentServiceSupport
    await contentServiceSupport.clearCache();

    IrisLog.info('NEXT_HF_CACHE_CLEAR_SUCCESS', {
      msg: 'Successfully cleared cache',
      status: 200
    });
  } catch (exception) {
    IrisLog.error('NEXT_HF_CACHE_CLEAR_ERROR', exception, {
      msg: 'Unable to clear cache for HeaderFooter',
      status: 500
    });
  }
};

/**
 * The method to handle all the SPA page transition `_next/api/hf/{siteDataConsumer}/{current_page_url}
 * This should not handle any invalid sessions as all the invalid sessions will be taken care at Nginx SSO agent level
 * @param req
 * @param res
 * @return {Promise<void>}
 */
const headerFooterAPIHandler = async (req, res) => {
  // TODO: In certain scenarios we may want the browser to cache this data.
  // For instance, ele-app-cc previously allowed special cases to cache.
  res.setHeader('Surrogate-Control', 'no-store');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  const reqParamSiteDataConsumerName = querystring.escape(req.params.siteDataConsumerName) || null;

  try {
    let hfCallResponse = undefined,
      statusCode;
    // Checks for request or app instance to be SBA
    const isSBATenant = req[TokenKey.KEY_TENANT_ID] === IrisTenantId.SBA || req[TokenKey.KEY_TENANT] === IrisStoreId.SBA
      || process.env.NODE_APP_INSTANCE === 'sba';
    // checks whether requested URL is under secure access category
    const isSecureRequest = req.query && (req.query['protected'] === 'true' || req.query['isSvr'] === 'Y');

    const pageIntlOverride = req.query && (req.query['pgIntlO'] === 'true' || req.query['pgIntlO'] === 'Y');

    if (isSBATenant && isSecureRequest && process.env.NODE_ENV !== 'development' &&
      (req.isAuthSessionCookieExpired || !isStrictLoggedInRequest(req))) {
      statusCode = 401;
    } else {
      const contextOptions = {
        siteDataConsumerName: reqParamSiteDataConsumerName,
        pageIntlOverride
      };

      hfCallResponse = await fetchSiteData(req, contextOptions);
      statusCode = 200;
    }
    const hasDebugHeaderInRequest = req && req.headers && req.headers['x-debug'];

    // TODO: Need to remove this info log after SBA production ramp completes
    if (IrisLog.isInfoLoggable() && !hasDebugHeaderInRequest && !IrisLog.isDebugLoggable()) {
      IrisLog.info('NEXT_HF_REQ_INFO', `Next JS HF request for ${reqParamSiteDataConsumerName}`, {
        [TokenKey.KEY_TENANT_ID]: req[TokenKey.KEY_TENANT_ID] || process.env.NODE_APP_INSTANCE,
        isAuthSessionCookieExpired: req.isAuthSessionCookieExpired,
        endpoint: req.originalUrl,
        method: req.method,
        headers: IrisLog.pickHeaders(req)
      });
    }

    if (IrisLog.isDebugLoggable() || hasDebugHeaderInRequest) {
      IrisLog.debug('NEXT_HF_REQ_DEBUG', `Next JS HF request for ${reqParamSiteDataConsumerName}`, {
        [TokenKey.KEY_TENANT_ID]: req[TokenKey.KEY_TENANT_ID],
        isAuthSessionCookieExpired: req.isAuthSessionCookieExpired,
        response: hfCallResponse,
        endpoint: req.originalUrl,
        method: req.method,
        headers: IrisLog.pickHeaders(req)
      });
    }

    res.status(statusCode).send(hfCallResponse);
  } catch (error) {
    IrisLog.error('NEXT_HF_REQ_ERR', error, {
      [TokenKey.KEY_TENANT_ID]: req[TokenKey.KEY_TENANT_ID],
      isAuthSessionCookieExpired: req.isAuthSessionCookieExpired,
      msg: `Next JS HF request for ${reqParamSiteDataConsumerName}`,
      endpoint: req.originalUrl,
      method: req.method,
      headers: IrisLog.pickHeaders(req)
    });

    res.status(500).send({});
  }
};

/**
 * This method will look for adobe live activities Scheduled and updates LRU cache which is needed for Performace :: RC  
 */
const scheduleHeaderAdobeActivities = () => contentServiceSupport.scheduleHeaderAdobeActivities();


module.exports = { headerFooterCacheClear, headerFooterAPIHandler, scheduleHeaderAdobeActivities };
