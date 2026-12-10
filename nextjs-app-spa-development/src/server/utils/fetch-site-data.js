// Header Deps (Have to use lib for node, might be able to use ESM if we deprecate lib)
const SiteVariableSupport = require('@ecuf/common/lib/utils/SiteVariableSupport').default;
const contentServiceSupport = require('@euf/ele-hf/lib/contentServiceSupport').default;

const shouldLogTiming = (req) => {
  const hasHeaderFlag = !!(req && req.headers && (req.headers['x-debug-timing'] === '1' || req.headers['x-debug']));
  const hasQueryFlag = !!(req && req.query && (req.query.__debugTiming === '1' || req.query.__debugTiming === 'true'));

  return hasHeaderFlag || hasQueryFlag;
};

const logTiming = (req, event, details = {}) => {
  if (!shouldLogTiming(req)) {
    return;
  }

  try {
    // eslint-disable-next-line no-console
    console.info(`[TIMING][${event}]`, JSON.stringify(details));
  } catch (_e) {
    // eslint-disable-next-line no-console
    console.info(`[TIMING][${event}]`, details);
  }
};

// TODO: Handle hitouch
const overrides = process.env.NODE_APP_INSTANCE === 'sba' ? {
  tenant: {
    legacy: 10101,
    fullName: 'StaplesAdvantage',
    shortName: 'sba'
  },
  isSBA: true,
  isCOM: false
} : {};

const fetchSiteData = async (req, contextOptions) => {
  const fetchStart = Date.now();
  const { siteDataConsumerName, pageIntlOverride } = contextOptions;
  let consumer = siteDataConsumerName;
  let routePrefix;

  // TODO: Do we need more logic for overrides?
  const siteVariables = SiteVariableSupport.buildSiteVariables(req, process.env.NODE_CONFIG_ENV, overrides);

  const initialState = {
    intl: {
      defaultLocale: siteVariables.hyphenatedLocale,
      locale: siteVariables.hyphenatedLocale,
      messages: {},
    },
    siteVariables: siteVariables
  };

  switch (siteDataConsumerName) {
    // ele-app-lpd (lpd-ui-client) routes
    case 'SKU':
    case 'SBASkuPage':
    case 'homepage':
    case 'dotcomDealsPage':
    case 'dotcomBundlePage':
    case 'bundlerPage':
    case 'dotcomCollectionPage':
    case 'dotcomCategoryPage':
    case 'comparePage':
    case 'lewis':
    case 'supplylist':
      initialState.criteoState = {
        criteoBeacons: {}
      };
      routePrefix = '/ele-lpd';
      break;

    // ele-app-search (search-ui-client) SBA
    case 'searchPageSba':
      routePrefix = '/sbaSearch';
      break;

    //ele-app-itf (itf-ui-client) sba route
    case 'itfHomePageSba':
    case 'itfBrandPageSba':
      routePrefix = '/sba-itfux';
      break;

    // ele-app-search & ele-app-itf (search-ui-client & itf-ui-client) routes
    case 'searchPage':
    case 'itfHomePage':
    case 'itfBrandPage':
      const zipCode =
        req.cookies.zipcode && /^\d{5}$/.test(req.cookies.zipcode)
          ? req.cookies.zipcode
          : '01702';
      initialState.siteVariables.zipCode = zipCode;
      routePrefix = '/searchux';
      break;

    // ele-app-user (user-ui-client) routes
    case 'userPage':
      routePrefix = '/gus';
      break;

    // ele-app-identity (idm-ui-client) routes
    case 'identityPage':
    case 'identityPageSba':
      routePrefix = '/idm';
      break;

    // ele-app-helpcenter (hc-ui-client) routes
    case 'ptdHc':
      // Helpcenter uses 'ptd' as consumer name but also passes in routePrefix
      consumer = 'ptd';
      routePrefix = '/hc';
      break;

    // ele-app-cc (cc-ui-client) routes
    case 'cart':
    case 'listPrintDetails':
    case 'listPrintQR':
    case 'mmxprint':
    case 'quickorder':
    case 'orderconfirm':
    case 'list':
    case 'ars':
    case 'giftcard':
    case 'cartOfficeSupplies':
    case 'kuberOrderConfirm':
    case 'ccSuggest': {
      const pageCookie = req.cookies['CSEG'];
      req.segmentCode = pageCookie || (req.cis && req.cis.custAttrbs && req.cis.custAttrbs.SEGMENTCODE) || '';
      // Call Site Vars with the req.segmentCode set differently for cart
      initialState.siteVariables = SiteVariableSupport.buildSiteVariables(req, process.env.NODE_CONFIG_ENV, overrides);
      routePrefix = '/cc';
      break;
    }

    // ele-app-rplus  (rplus-ui-client) DOTCOM & SBA routes
    case 'rplusHomePage':
    case 'rplusCustomPickPage':
    case 'rplusBenefitsPage':
    case 'rplusMembershipHubPage':
    case 'rplusSBAMemberships':
    case 'rplusSBABenefitsPage':
    case 'rplusSBABenefitsSelectPage':
    case 'rplusSBAOfficeHeroPage':
    case 'rplusSBAWorkWinsPage':
    case 'rplusSBAProactivePriceProtectionPage':
    case 'rplusSBABreakroomPremiumPage':
    case 'rplusSBAQMembershipPage':
    case 'rplusSBAMemberServicesPage':
    case 'rplusSBAQuarterlyMembershipStatementPage':
    case 'rplusSBATermsAndConditionsPremiumPage':
    case 'rplusSBATermsAndConditionsSelectPage':
    case 'rplusSBATermsAndConditionsPriceMatchPremiumPage':
      routePrefix = '/rplus';
      break;

    // ele-app-sdc  (orders-ui-client) AKA PTD routes
    case 'ptd':
      routePrefix = '/sdc/ptd';
      break;

    case 'approvals':
      routePrefix = '/gap';
      break;

    case 'tpv':
      routePrefix = '/tpv';
      break;
      
    case 'uprint':
      routePrefix = '/uprint';
      break;

    case 'specials':
      routePrefix = '/specials';
      break;

    case 'reports':
      routePrefix = '/reports';
      break;

  }

  // remove `intl` from initial state to allow loading of locales from the domain page
  if (pageIntlOverride) {
    delete initialState.intl;
  }

  // consumer will be 'unknown' in the undefined case
  consumer = consumer !== 'unknown' ? consumer : '';
  // if routePrefix is not available default header service calls to LPD :: RC
  routePrefix = routePrefix ? routePrefix : '/ele-lpd';

  logTiming(req, 'FETCH_SITE_DATA_START', {
    siteDataConsumerName,
    consumer,
    routePrefix,
    url: req && req.originalUrl
  });

  const resolveStart = Date.now();
  const siteData = await contentServiceSupport.resolveHFContent({
    req,
    consumer,
    routePrefix,
    initialState
  });

  const resolveDurationMs = Date.now() - resolveStart;
  const totalDurationMs = Date.now() - fetchStart;

  logTiming(req, 'FETCH_SITE_DATA_DONE', {
    siteDataConsumerName,
    consumer,
    routePrefix,
    resolveDurationMs,
    totalDurationMs,
    hasHeaderState: !!(siteData && siteData.headerState),
    hasFooterState: !!(siteData && siteData.footerState)
  });

  if (siteData.headerState && siteData.headerState.breakpoint) {
    global.staplesInitialBreakpoint = siteData.headerState.breakpoint;
  }

  return siteData;
};

const getMockSiteData = (req) => {
  const siteVariables = SiteVariableSupport.buildSiteVariables(req, process.env.NODE_CONFIG_ENV, overrides);
  const { searchConfig } = contentServiceSupport.getConfig();
  // TODO: Should we use a valid JWT for these calls?
  const { headerState } = contentServiceSupport.getMockHeaderData(siteVariables, /* placeholder JWT */ {}, req, searchConfig);
  const { footerState } = contentServiceSupport.getMockFooterData(siteVariables, /* placeholder JWT */ {}, req);

  if (headerState && headerState.breakpoint) {
    global.staplesInitialBreakpoint = headerState.breakpoint;
  }

  return {
    intl: {
      defaultLocale: siteVariables.hyphenatedLocale,
      locale: siteVariables.hyphenatedLocale,
      messages: {},
    },
    siteVariables,
    headerState,
    footerState,
  };
};

module.exports = { fetchSiteData, getMockSiteData };
