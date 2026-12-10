const { IrisAppTenant, IrisLog } = require('iris-node-common');
const config = require('config');

/**
 * The method to check whether request cookies has SBA punchOut domain identifier cookie
 *
 * @param {string} punchOutCookieName
 * @param {Express.Request} request  Express request for SSR of a page
 * @return {boolean}
 */
const hasSBAPunchOutCookie = (punchOutCookieName, request) => {
  const punchOutCookieValue =
    (request.cookies && request.cookies[punchOutCookieName] != null) ? request.cookies[punchOutCookieName] : null;
  return punchOutCookieValue != null && punchOutCookieValue === '1';
};

/**
 * The method to check the current request is from Staples punchout domains
 *
 * @param {Express.Request} request  Express request for SSR of a page
 * @return {boolean}
 */
const isPunchoutDomainsRequest = (request) => {
  const currentReqHost = IrisAppTenant.getPlainHostFromRequest(request);
  const punchoutDomainList = config.has('siteDomainsInfo.punchoutDomains') ? config.get('siteDomainsInfo.punchoutDomains', []) : [];
  const punchoutDomainCookieName = config.has('siteDomainsInfo.punchOutDomainCookieName') ? config.get('siteDomainsInfo.punchOutDomainCookieName', '') : '';
  return (!!currentReqHost && hasSBAPunchOutCookie(punchoutDomainCookieName, request) &&
    punchoutDomainList.includes(currentReqHost));
};

/**
 * The method to check the current request is from Staples HiTouch domain
 *
 * @param {Express.Request} request  Express request for SSR of a page
 * @return {boolean}
 */
const isHiTouchDomain = (request) => {
  const currentReqHost = IrisAppTenant.getPlainHostFromRequest(request);
  const hitouchDomain = config.has('siteDomainsInfo.hitouchDomain') ? config.get('siteDomainsInfo.hitouchDomain', '') : '';
  return (currentReqHost && currentReqHost === hitouchDomain);
};

/**
 * The method to check the current reqeust is localhost or local development
 *
 * @param {Express.Request} request  Express request for SSR of a page
 * @returns {boolean}
 */
const isLocalDevDomain = (request) => {
  const { APP_ENV, NODE_ENV = 'development' } = process.env;

  const isLocalDev = NODE_ENV === 'development' || APP_ENV === 'local-prod';
  const currentReqHost = IrisAppTenant.getPlainHostFromRequest(request);

  return (isLocalDev || currentReqHost.startsWith('localhost'));
};

/**
 * The method to identify and provide env and domain specific CSP info through next/config for SBA and DOTCOM sites
 *
 * @param {Express.Request} request  Express request for SSR of a page
 * @returns {string}
 */
const fetchContentSecurityPolicy = (request) => {
  const cspConfig = config.has('cspConfig') ? config.get('cspConfig', {}) : {};
  const isPunchoutDomain = isPunchoutDomainsRequest(request);
  const isLocalDev = isLocalDevDomain(request);
  let cspData = null;

  // Here checks and returns appropriate config for below conditions
  if (isPunchoutDomain) {
    cspData = cspConfig['punchOutCSPContent'];
  } else if (isLocalDev) {
    cspData = cspConfig['localhostCSPContent'];
  } else {
    cspData = cspConfig['cspContent'];
  }

  return cspData;
};

module.exports = {
  isHiTouchDomain,
  isLocalDevDomain,
  isPunchoutDomainsRequest,
  fetchContentSecurityPolicy
};
