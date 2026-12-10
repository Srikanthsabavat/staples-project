// pages/_document.js
// ================================================================
// HYBRID MODE - Single Build for All Browsers
// ================================================================
// The build output (.next) serves both modern and legacy browsers.
// - Babel transpiles ES6 syntax to ES5 (arrow functions, classes, etc.)
// - Next.js 15 provides automatic polyfills via nomodule strategy
//
// SUPPORTED BROWSERS (from .browserslistrc):
//   Chrome 49+, Firefox 52+, Safari 10+, Edge 16+
//   Samsung 5+, Opera 36+, iOS Safari 10+
//   NO IE11 support
//
// BUILD COMMAND:
//   npm run build  -> Single hybrid build serving all browsers
//
// TO SWITCH TO ES6-ONLY (future optimization):
//   1. Update .browserslistrc: rename [modern] to [production]
//   2. Rebuild: npm run build
//   3. Bundles will be ~20-30% smaller
//   4. Only supports: Chrome 61+, Firefox 60+, Safari 11+, Edge 16+
// ================================================================
import React from 'react';
import NextDocument, { Html, Main } from 'next/document';
import Script from 'next/script';
import serialize from 'serialize-javascript';
import { NextHeadOverride, NextScriptOverride } from '../components/next-document-overrides';
import get from 'lodash/get';
import getConfig from 'next/config';
import { ServerStyleSheet } from 'styled-components';
// Raw assets (ensure raw-loader is still configured in your webpack path or migrate to importing static files)
import nrSnippet from '!!raw-loader!@euf/global-assets/public/newrelic/browserjs/nrSnippet';
import blueTriangle from '!!raw-loader!@euf/global-assets/public/bluetriangle/btt';
import hiTouchOverride from '!!raw-loader!@euf/global-assets/public/sba/overrides/hitouch/overridesnippet';
import tagManager from '!!raw-loader!@euf/global-assets/public/analytics/tagmanager';
import { loadGoogleCaptchaScript } from '@ecuf/common/src/utils/recaptcha-util';
import { getHumanCaptchaScriptUrl } from '@ecuf/common/src/utils/human-captcha-util';

const { NODE_ENV } = process.env;
const isDevelopment = NODE_ENV === 'development';
const { nudataConfigBaseUrl } = getConfig().serverRuntimeConfig;
const { idmConfig } = getConfig().serverRuntimeConfig;
const { dotCom = {
  reCaptchaPolicyKeyUrl: '',
  reCaptchaScoreKeyUrl: '' },
sba = {
  reCaptchaPolicyKeyUrl: '',
  reCaptchaScoreKeyUrl: ''
}, enableRecaptchaInNextJS = false, enableHumanCaptcha = false, humanSensorUrl = '' } = idmConfig || {};

// Build mode indicator for debugging/monitoring
// HYBRID = single build serving both ES5 and ES6 browsers
const BUILD_MODE = 'hybrid';

class Document extends NextDocument {
  static async getInitialProps(ctx) {
    const req = get(ctx, 'req', {});
    const headers = get(req, 'headers', {});
    const query = get(req, 'query', {});
    const shouldLogTiming = !!(
      (headers && (headers['x-debug-timing'] === '1' || headers['x-debug'])) ||
      (query && (query.__debugTiming === '1' || query.__debugTiming === 'true'))
    );
    const totalStart = Date.now();

    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;
    const helmetContext = {};
    try {
      if (shouldLogTiming) {
        // eslint-disable-next-line no-console
        console.info('[TIMING][DOCUMENT_GIP_START]', JSON.stringify({ url: req.originalUrl }));
      }

      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} helmetContext={helmetContext} />),
        });

      const nextInitialPropsStart = Date.now();
      const initialProps = await super.getInitialProps(ctx);
      const request = req;
      const isHiTouchDomain = get(request, 'locals.isHiTouchDomain', '');
      const cspContent = get(request, 'locals.cspContent', '');

      if (shouldLogTiming) {
        // eslint-disable-next-line no-console
        console.info('[TIMING][DOCUMENT_GIP_DONE]', JSON.stringify({
          url: req.originalUrl,
          nextInitialPropsDurationMs: Date.now() - nextInitialPropsStart,
          totalDurationMs: Date.now() - totalStart
        }));
      }

      return {
        ...initialProps,
        request,
        helmet: helmetContext.helmet,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
        metaTagsConfig: { isHiTouchDomain, cspContent },
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    const safeToComponent = (part) => (part && typeof part.toComponent === 'function' ? part.toComponent() : null);

    const safeAttrs = (part) => {
      // Helmet returns an object from .toComponent() for html/body attributes
      const out = safeToComponent(part);
      return out && typeof out === 'object' ? out : {};
    };

    const { helmet = {}, request = {}, metaTagsConfig } = this.props;
    // const { bodyAttributes, htmlAttributes } = helmet;
    const userAgent = get(request, 'headers["user-agent"]', '');
    const idmgcp = get(request, 'cookies["idmgcp"]');
    const tenant = get(request, 'tenantId', '');
    const { reCaptchaPolicyKeyUrl, reCaptchaScoreKeyUrl } = tenant === 'StaplesAdvantage' ? sba : dotCom;
    const disablePreloadJS = get(request, 'headers["x-disable-preload-js"]', '');
    global.nextUserAgent = userAgent; // legacy global usage

    // Bot detection is handled in the Express server (src/server/index.js), which
    // sets the `x-is-bot` request header. Read the pre-computed value instead of
    // calling detectBot().
    const isBot = get(request, 'locals.isBot', false) === true;
    const skipNewRelic = !!get(request, 'query.skipNr', isBot);
    const skipBlueTriangle = !!get(request, 'query.skipBt', isBot);
    const skipAdobeTags = !!get(request, 'query.skipAdobeTm', isBot);

    const bodyProps = helmet ? safeAttrs(helmet.bodyAttributes) : {};
    const htmlProps = helmet ? safeAttrs(helmet.htmlAttributes) : {};
    const helmetTitleTags = React.Children.toArray(safeToComponent(helmet && helmet.title)).filter((tag) =>
      React.Children.toArray(tag.props.children).some((text) => String(text).length > 0)
    );
    const serializedBuildMode = serialize(BUILD_MODE);
    const serializedBaseUrl = serialize(nudataConfigBaseUrl);
    /*
    const headTags = Object.keys(helmet || {})
      .filter((key) => key !== 'htmlAttributes' && key !== 'bodyAttributes')
      .flatMap((key) => helmet[key]?.toComponent() || []);
*/
    const headTags = helmet
      ? [
        safeToComponent(helmet.base),
        ...helmetTitleTags,
        safeToComponent(helmet.meta),
        safeToComponent(helmet.link),
        safeToComponent(helmet.noscript),
        safeToComponent(helmet.script),
        safeToComponent(helmet.style),
      ]
        .flat()
        .filter(Boolean)
      : null;

    return (
      <Html
        xmlns='http://www.w3.org/1999/xhtml'
        xmlLang='en-US'
        lang='en-US'
        {...{
          'xmlns:og': 'http://opengraphprotocol.org/schema/',
          'xmlns:fb': 'http://www.facebook.com/2008/fbml',
        }}
        {...htmlProps}
      >
        <NextHeadOverride isBot={isBot} disablePreloadJS={disablePreloadJS}>
          {enableHumanCaptcha && humanSensorUrl && tenant === 'StaplesDotCom' && (
            getHumanCaptchaScriptUrl({ url: humanSensorUrl })
          )}
          {headTags}
          <meta
            name='facebook-domain-verification'
            content='wqt61nerbf057fht2t5fxttv8tq508'
          />
          <meta name='p:domain_verify' content='da352088b04d1bbbe89261b6d54fc1d7' />

          <meta httpEquiv='Content-Security-Policy' content={metaTagsConfig.cspContent} />
        </NextHeadOverride>

        <body {...bodyProps}>
          <Main />

          <Script id='react-global' strategy='beforeInteractive'>
            {'window.React = window.React;'}
          </Script>

          {isDevelopment && (
            <Script
              id='shadydom'
              src='https://cdnjs.cloudflare.com/ajax/libs/shadydom/1.8.0/shadydom.min.js'
              strategy='beforeInteractive'
            />
          )}

          {!isBot && (
            <Script
              id='nextjs-page-config'
              strategy='beforeInteractive'
            >
              {`
                  window.NEXTJS_SPA = true;
                  window.NEXTJS_BUILD_MODE = ${serializedBuildMode};
                  window.Analytics = window.Analytics || {};
                  if (typeof window !== 'undefined' && !window.googleReady) {
                    window.googleReady = function(){};
                  }
                  window.ere = true;
                  ${nudataConfigBaseUrl ? `window.BASEURL = ${serializedBaseUrl};`: ''}
              `}
            </Script>
          )}

          <NextScriptOverride isBot={isBot} disablePreloadJS={disablePreloadJS} />
          {!skipNewRelic && (
            <Script
              id='newrelic-browser'
              type='text/javascript'
              data-sta='nr'
              strategy='beforeInteractive'
            >
              {nrSnippet}
            </Script>
          )}
          {!skipBlueTriangle && (
            <Script
              id='blue-triangle'
              type='text/javascript'
              data-sta='btt'
              strategy='beforeInteractive'
            >
              {blueTriangle}
            </Script>
          )}
          {!skipAdobeTags && (
            <Script
              id='adobe-tag-manager'
              type='text/javascript'
              data-sta='atm'
              strategy='beforeInteractive'
            >
              {tagManager}
            </Script>
          )}
          {metaTagsConfig.isHiTouchDomain && (
            <Script
              id='hitouch-override'
              type='text/javascript'
              data-sta='ht'
              strategy='beforeInteractive'
            >
              {hiTouchOverride}
            </Script>
          )}
          {enableRecaptchaInNextJS && (reCaptchaScoreKeyUrl || reCaptchaPolicyKeyUrl) && (
            loadGoogleCaptchaScript(idmgcp ? reCaptchaScoreKeyUrl : reCaptchaPolicyKeyUrl, true)
          )}

          <noscript>
            <h4>JavaScript is Disabled</h4>
            <p>Sorry, this webpage requires JavaScript to function correctly.</p>
            <p>Please enable JavaScript in your browser and reload the page.</p>
          </noscript>

          <input type='hidden' id='mmxPage' value='true' />
        </body>
      </Html>
    );
  }
}

export default Document;
