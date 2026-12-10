import React from 'react';
import getConfig from 'next/config';

const { serverRuntimeConfig } = getConfig();

const withBaseSettings = (PageComponent) => {
  const {
    domainName,
    layout,
    reduxModules
  } = PageComponent;

  const logTiming = (context, event, details = {}) => {
    if (typeof window !== 'undefined') {
      return;
    }

    const headers = context && context.req && context.req.headers;
    const hasHeaderFlag = !!(headers && (headers['x-debug-timing'] === '1' || headers['x-debug']));
    const query = context && context.req && context.req.query;
    const hasQueryFlag = !!(query && (query.__debugTiming === '1' || query.__debugTiming === 'true'));
    const shouldLog = hasHeaderFlag || hasQueryFlag;

    if (!shouldLog) {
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

  const PageWithBaseSettings = (props) => <PageComponent {...props} />;

  // Pass these on for logic in _app.js.
  PageWithBaseSettings.reduxModules = reduxModules;
  PageWithBaseSettings.layout = layout;

  PageWithBaseSettings.getInitialProps = async (context) => {
    const startTime = Date.now();

    // Set `serverApiBaseHost` on `context` based on the `domainName` of the page. This property
    // will be used in the page's `getInitialProps` (likely via `fetchInitialData` from ecuf-common)
    // to fetch data during SSR. This is not necessary for client fetches.
    if (typeof window === 'undefined' && serverRuntimeConfig.domainHostNames && domainName) {
      const baseHost = serverRuntimeConfig.domainHostNames[domainName] || '';
      context.serverApiBaseHost = baseHost;
    }

    // This will be consumed by `fetchSiteData` to fetch header data.
    context.siteDataConsumerName = PageComponent.siteDataConsumerName || 'unknown';
    context.protected = PageComponent.protected || false;
    context.pageIntlOverride = PageComponent.pageIntlOverride || false;

    let pageProps;
    try {
      logTiming(context, 'PAGE_GIP_START', {
        page: PageComponent.displayName || PageComponent.name || 'UnknownPage',
        domainName,
        siteDataConsumerName: context.siteDataConsumerName,
        asPath: context.asPath || (context.req && context.req.originalUrl)
      });

      pageProps = PageComponent.getInitialProps ? await PageComponent.getInitialProps(context) : {};

      logTiming(context, 'PAGE_GIP_DONE', {
        page: PageComponent.displayName || PageComponent.name || 'UnknownPage',
        domainName,
        siteDataConsumerName: context.siteDataConsumerName,
        durationMs: Date.now() - startTime,
        asPath: context.asPath || (context.req && context.req.originalUrl)
      });
    } catch (error) {
      logTiming(context, 'PAGE_GIP_ERROR', {
        page: PageComponent.displayName || PageComponent.name || 'UnknownPage',
        domainName,
        siteDataConsumerName: context.siteDataConsumerName,
        durationMs: Date.now() - startTime,
        message: error && error.message,
        asPath: context.asPath || (context.req && context.req.originalUrl)
      });

      // Allow it to fail silently.
    }

    return pageProps ? pageProps : {};
  };

  if (process.env.NODE_CONFIG_ENV !== 'azureprod') {
    const displayName = PageComponent.displayName || PageComponent.name || 'PageComponent';
    PageWithBaseSettings.displayName = `withBaseSettings(${displayName})`;
  }

  return PageWithBaseSettings;
};

export default withBaseSettings;
