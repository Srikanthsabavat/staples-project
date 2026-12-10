import 'regenerator-runtime/runtime';
import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import PropTypes from 'prop-types';
import NextApp from 'next/app';
import getConfig from 'next/config';
import { Provider } from 'react-intl-redux';
import NextHead from 'next/head';
import Router, { useRouter } from '@ecuf/common/src/router';
import HelmentAsyncHead, { ReactHelmetProvider } from '@ecuf/common/src/components/head';
import { startRouteChange } from '@ecuf/common/src/utils/route-change-analytics';
import { triggerCustomEvent } from '@ecuf/common/src/utils/trigger-custom-event';
import BotContextProvider from '@ecuf/common/src/components/isbot-context';
import { SiteContext } from '@ecuf/common/src/components/site-context';
import Layout from '../components/layout';
import getOrCreateStore from '../redux/get-or-create-store';
import reloadIfStaleSession, { getTimeInSeconds } from '../helpers/reload-if-stale-session';
import { sendPageChangeNotification } from '../helpers/page-change-handler';
import ResetCSS from 'staples-ui/dist/styles/ele-ui/components/ResetCSS';
import { ThemeProvider } from 'styled-components';
import { themes } from 'staples-ui/dist/styles/theme';
import get from 'lodash/get';
import 'react-perfect-scrollbar/dist/css/styles.css';

// ============================================================================
// NEXT.JS 15 + REACT 18 UPGRADE: Console Warning Suppression (SSR + Browser)
// ============================================================================
// During the Next.js 10→15 + React 16→18 upgrade, suppress verbose warnings
// that will be addressed when 'use client'/'use server' directives are added.
// This significantly reduces dev terminal/console noise on BOTH server and client.
//
// TO RE-ENABLE: Delete or comment out this entire section once component
// boundaries are defined with 'use client' directives.
// ============================================================================
const shouldSuppressWarning = (args) => {
  const message = args.map((arg) => {
    if (typeof arg === 'string') return arg;
    if (arg?.message) return arg.message;
    return String(arg);
  }).join(' ').toLowerCase();

  const suppressed = [
    // PropTypes validation warnings (will be replaced by TypeScript)
    'failed prop type',
    'invalid prop',
    'prop type',
    'proptype',
    'proptypes',
    // defaultProps deprecation (common during React 18 migration)
    'support for defaultprops',
    'default parameters instead',
    // styled-components custom prop warnings
    'styled-components: it looks like an unknown prop',
    'styled-components: transient props',
    // React DOM unrecognized prop warnings
    'react does not recognize the',
    'did you mean',
    'lowercase',
    // useLayoutEffect SSR warnings (common, will be fixed with 'use client')
    'uselayouteffect does nothing on the server',
    'hydration mismatch',
    // List key warnings (common in transition period)
    'each child in a list should have a unique "key" prop',
    // ARIA attribute case sensitivity
    'invalid aria attribute',
    'did you mean aria-',
    // Invalid DOM properties
    'invalid dom property',
    'did you mean',
    'camelcase',
    // empty getInitialProps (known issue during migration)
    'returned an empty object from `getinitialprops`',
    // Array vs single element (common with Fragment usage)
    'expected a single reactelement',
    'expected a single element',
    // Module/component instantiation
    'cannot use',
    'must be',
    // React Server Components (will be resolved with 'use client')
    'use client',
    'use server',
    'server component',
    'client component',
  ];

  return suppressed.some((pattern) => message.includes(pattern));
};

// Apply console filtering on BOTH server and client
//eslint-disable-next-line no-console --- IGNORE ---
const originalWarn = console.warn;
//eslint-disable-next-line no-console --- IGNORE ---
const originalError = console.error;

//eslint-disable-next-line no-console --- IGNORE ---
console.warn = (...args) => {
  if (!shouldSuppressWarning(args)) {
    originalWarn(...args);
  }
};

//eslint-disable-next-line no-console --- IGNORE ---
console.error = (...args) => {
  if (!shouldSuppressWarning(args)) {
    originalError(...args);
  }
};

const { publicRuntimeConfig = {} } = getConfig() || {};
const { spaRefreshTimeoutInSeconds = null, appleItunesAppId = null } = publicRuntimeConfig;

const App = ({ Component, initialStateOrStore, pageProps, isBot, referrerPath, helmetContext }) => {
  const { layout = {}, reduxModules: pageReduxModules = [] } = Component;
  const {
    footer: showFooter = true,
    header: showHeader = true,
    defaultHeaderProps = {},
  } = layout;

  const store =
    initialStateOrStore?.dispatch && initialStateOrStore?.getState
      ? initialStateOrStore
      : getOrCreateStore(initialStateOrStore, pageReduxModules);

  // Masks the previous page during a client-side navigation. Set on routeChangeStart,
  // cleared on routeChangeComplete (successful nav) and on a REAL routeChangeError. It is
  // NOT cleared on a cancelled navigation (see handleRouteChangeError below).
  const [isRouteChanging, setIsRouteChanging] = useState(false);

  // Reliable fallback for redirect landings. On the client, a data-service redirect (RedirectHandler)
  // is issued via Router.replaceRoute after the page's XHR resolves, so a redirect chain is a series
  // of rapid sequential navigations. Under Next 15, the final landing can fail to emit
  // routeChangeComplete (timing race), which would leave the mask (isRouteChanging) stuck true and
  // the page hidden behind the loader. However, Next commits the new route state (updating
  // router.asPath and re-rendering this component) BEFORE emitting routeChangeComplete, so the state
  // commit succeeds even when the event is missed. Clearing the mask on asPath change therefore
  // releases it once the destination route is active. This is additive: routeChangeComplete still
  // clears the mask in the normal case; this only guarantees it is not left stuck when that event is
  // missed. asPath commits at nav completion (not start), so it does not clear the mask too early.
  const router = useRouter();
  const currentAsPath = router && router.asPath;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setIsRouteChanging(false);
  }, [currentAsPath]);

  const routeId = get(store.getState(), 'siteVariables.ctx.routeId');
  const theme = get(themes, routeId, themes.default);
  const siteContextValues = {
    routeId,
    routeType: get(store.getState(), 'siteVariables.ctx.routeType'),
    tenantId: get(store.getState(), 'siteVariables.tenant.shortName'),
    referrerPath,
  };

  // Set global user agent (legacy; consider removing)
  if (typeof window !== 'undefined') {
    global.nextUserAgent = navigator.userAgent;

    // Scaffold Analytics structure on initial load to prevent crashes in UI clients
    // that access window.Analytics.tracking/traffic/override before the analytics
    // library initializes. This is backward-compatible — the analytics library
    // overwrites these objects when it loads.
    window.Analytics = window.Analytics || {};
    window.Analytics.traffic = window.Analytics.traffic || {};
    window.Analytics.tracking = window.Analytics.tracking || {};
    window.Analytics.override = window.Analytics.override || {};
    window.Analytics.global = window.Analytics.global || {};
    window.Analytics.global.visitor = window.Analytics.global.visitor || {};

    // Scaffold Adobe Experience (ae) adapter to prevent crashes in SBA UI clients
    // (cc-ui-client staplesPay, orders-ui-client PTDAnalyticsService) that call
    // window.ae.adapter.* before the AE library loads.
    const noOp = () => {};
    window.ae = window.ae || {};
    window.ae.adapter = window.ae.adapter || {};
    window.ae.adapter.contentloading = window.ae.adapter.contentloading || noOp;
    window.ae.adapter.errorHandling = window.ae.adapter.errorHandling || noOp;
    window.ae.adapter.trackAction = window.ae.adapter.trackAction || noOp;
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // reset Analytics tracking and override objects to avoid porting invalid data across
    const resetAnalyticsObject = (_, { shallow }) => {
      if (shallow) return;
      window.Analytics = window.Analytics || {};
      window.Analytics.traffic = {};
      window.Analytics.tracking = {};
      window.Analytics.override = {};
    };

    const fireSpaEvents = (path) => {
      triggerCustomEvent('spa-page-unload');
      startRouteChange(path);
      window.spaReferrer = window.location.href;
    };

    const reloadIfStale = (nextPath) =>
      reloadIfStaleSession(getTimeInSeconds(), spaRefreshTimeoutInSeconds, nextPath);

    const scrollToTop = (url, options = { shallow: false }) => {
      if (!options.shallow) {
        requestAnimationFrame(() => {
          window.scrollTo(0, 1);
        });
      }
    };

    const startRouteChangeMask = (url, options = {}) => {
      if (options.shallow) return;
      flushSync(() => {
        setIsRouteChanging(true);
      });
      window.scrollTo(0, 0);
    };

    const stopRouteChangeMask = () => {
      flushSync(() => {
        setIsRouteChanging(false);
      });
    };

    // routeChangeError fires for BOTH real errors AND cancelled navigations (Next sets
    // `err.cancelled === true` when one navigation supersedes another - e.g. clicking
    // "View cart" cancels an in-flight route change). A cancelled navigation is NOT a
    // failure: the real navigation is still in progress, so we must NOT unmask here or the
    // previous page briefly flashes on the new URL. Only unmask on a genuine error.
    const handleRouteChangeError = (err) => {
      if (err && err.cancelled) return;
      stopRouteChangeMask();
    };

    Router.beforePopState((state) => {
      state.options.scroll = false;
      return true;
    });

    // Registered first so the loading state commits before any other routeChangeStart work.
    Router.events.on('routeChangeStart', startRouteChangeMask);
    Router.events.on('routeChangeStart', fireSpaEvents);
    Router.events.on('routeChangeStart', reloadIfStale);
    Router.events.on('routeChangeStart', resetAnalyticsObject);
    Router.events.on('routeChangeComplete', stopRouteChangeMask);
    Router.events.on('routeChangeComplete', scrollToTop);
    Router.events.on('routeChangeComplete', sendPageChangeNotification);
    Router.events.on('routeChangeError', handleRouteChangeError);

    // Manually call the handler on initial load (intentionally pass null, null)
    // to let it prepare the full URL part
    sendPageChangeNotification(null, null);

    return () => {
      Router.events.off('routeChangeStart', startRouteChangeMask);
      Router.events.off('routeChangeStart', fireSpaEvents);
      Router.events.off('routeChangeStart', reloadIfStale);
      Router.events.off('routeChangeStart', resetAnalyticsObject);
      Router.events.off('routeChangeComplete', stopRouteChangeMask);
      Router.events.off('routeChangeComplete', scrollToTop);
      Router.events.off('routeChangeComplete', sendPageChangeNotification);
      Router.events.off('routeChangeError', handleRouteChangeError);
    };
  }, [spaRefreshTimeoutInSeconds]);

  return (
    <ReactHelmetProvider context={helmetContext}>
      <Provider store={store}>
        <ResetCSS />
        <ThemeProvider theme={theme}>
          <BotContextProvider isBot={isBot}>
            <SiteContext.Provider value={siteContextValues}>
              <Layout
                showFooter={showFooter}
                showHeader={showHeader}
                defaultHeaderProps={defaultHeaderProps}
                isRouteChanging={isRouteChanging}
              >
                {/* Use `next/head` here to override the default meta charset and viewport. Use `react-helmet`
              for everything else. */}
                <NextHead>
                  <meta charSet='UTF-8' />
                  <meta
                    name='viewport'
                    content='width=device-width, initial-scale=1.0'
                  />
                </NextHead>

                <HelmentAsyncHead>
                  <meta
                    httpEquiv='X-UA-Compatible'
                    content='IE=edge,chrome=1'
                  />
                  <meta
                    httpEquiv='Content-Type'
                    content='text/html; charset=utf-8'
                  />
                  <meta httpEquiv='x-dns-prefetch-control' content='on' />
                  <meta httpEquiv='content-language' content='en-us' />
                  <link
                    rel='apple-touch-icon'
                    href='https://www.staples.com/sbd/img/ico/favicon.ico'
                  />
                  {!!appleItunesAppId && (
                    <meta name='apple-itunes-app' content={appleItunesAppId} />
                  )}
                </HelmentAsyncHead>

                <Component {...pageProps} />
              </Layout>
            </SiteContext.Provider>
          </BotContextProvider>
        </ThemeProvider>
      </Provider>
    </ReactHelmetProvider>
  );
};

App.getInitialProps = async (appContext) => {
  const { Component, ctx = {} } = appContext;
  const { reduxModules: pageReduxModules } = Component;

  // Bot detection is handled in the Express server (src/server/index.js), which
  // sets the `x-is-bot` REQUEST header (Next.js Edge middleware does NOT run under
  // our custom server). Read it server-side from ctx.req.headers.
  // (On the client this stays false in GIP; the value is passed down via SSR props.)
  let isBot = false;
  if (typeof window === 'undefined') {
    isBot = ctx.req?.locals?.isBot === true;
  }

  let referrerPath = null;

  ctx.store = getOrCreateStore();
  ctx.store.toJSON = () => ctx.store.getState();

  if (typeof window === 'undefined') {
    if (pageReduxModules) {
      ctx.store.addPageModules(pageReduxModules);
    }
  }

  if (typeof window === 'undefined') {
    appContext.ctx.asPath = ctx.req.originalUrl;
    referrerPath = ctx.req.originalUrl;
  } else {
    appContext.ctx.asPath = appContext.router._inFlightRoute;
    referrerPath = appContext.ctx.asPath;
  }

  let appProps = {};
  try {
    appProps = await NextApp.getInitialProps(appContext);
  } catch (error) {
    // Intentionally ignore getInitialProps errors to prevent app crashes
  }

  if (typeof window !== 'undefined') {
    // Note - GIP doesn't run on shallow routing.
    // If this line is moved out of GIP we need to add back logic to check for shallow routes
    // Excluding approvals from this logic to support the redux data pass onto all tabs in soft-nav of client side
    if (!(ctx.siteDataConsumerName === 'approvals' || ctx.siteDataConsumerName === 'easyRewardsPage')) {
      ctx?.store?.removePageModules?.();
    }
    if (pageReduxModules) {
      ctx.store.addPageModules(pageReduxModules);
    }
  }

  return {
    ...appProps,
    isBot,
    referrerPath,
    initialStateOrStore: ctx.store,
  };
};

App.propTypes = {
  Component: PropTypes.elementType.isRequired,
  initialStateOrStore: PropTypes.object.isRequired,
  pageProps: PropTypes.object,
  isBot: PropTypes.bool,
  referrerPath: PropTypes.string,
  helmetContext: PropTypes.object
};

export default App;