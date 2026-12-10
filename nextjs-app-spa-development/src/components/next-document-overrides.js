import React from 'react';
import memoize from 'lodash/memoize';
// eslint-disable-next-line @next/next/no-document-import-in-page
import { Head, NextScript } from 'next/document';

const { NODE_ENV } = process.env;
const isDevelopment = NODE_ENV === 'development';

const linkHeader = (fileName, as) =>
  `</_next/${fileName}>;rel="preload";as="${as}"`;

// These chunks are considered “critical” and not external for your logic
const inlineScriptStrings = ['static/chunks/main', 'static/chunks/framework', 'static/chunks/webpack'];

const isExternalJS = memoize((fileName) => {
  const isNotCritical = !inlineScriptStrings.some((s) => fileName.startsWith(s));
  const isCSSChunk = fileName.endsWith('js') && fileName.includes('_CSS');
  return isNotCritical && !isCSSChunk;
});

// EXECUTABLE JavaScript (JS bundles / inline JS) vs NON-executable data scripts
// (e.g. JSON-LD). For bots we strip executable JS but MUST preserve data scripts
// like application/ld+json (crawler SEO structured data).
const isExecutableScript = (child) => {
  if (!child || child.type !== 'script') return false;
  const type = child.props?.type;
  if (type && type !== 'text/javascript' && type !== 'module' && type !== '') {
    return false;
  }
  return true;
};

class NextHeadOverride extends Head {
  // Override preload main links: send link headers for external scripts if allowed
  getPreloadMainLinks = (files) => {
    if (this.props.isBot) {
      return null;
    }

    const jsPreloadLinkHeaders = [];
    const preloadFiles = {
      ...files,
      allFiles: files.allFiles.filter((fileName) => {
        const external = isExternalJS(fileName);
        if (fileName.endsWith('.js')) {
          if (external) {
            jsPreloadLinkHeaders.push(linkHeader(fileName, 'script'));
            return false;
          }
        }
        return external;
      })
    };

    if (!this.props.disablePreloadJS && this.context?.request?.res && jsPreloadLinkHeaders.length) {
      this.context.request.res.append('Link', jsPreloadLinkHeaders.join(','));
    }

    return super.getPreloadMainLinks(preloadFiles);
  };

  getPreloadDynamicChunks = () => {
    if (this.props.disablePreloadJS) {
      return null;
    }
    return super.getPreloadDynamicChunks();
  };

  render() {
    if (!this.props.isBot) {
      const originalHead = super.render();

      return React.cloneElement(originalHead, originalHead.props, [
        ...React.Children.toArray(originalHead.props.children)
      ]);
    }

    // Bot path: reuse Next's native head (correct CSS, styles, meta, JSON-LD) and strip
    // only EXECUTABLE JS <script> nodes, recursing into Fragments so nested bundle
    // scripts are also removed. Non-executable data scripts (application/ld+json) are kept.
    const originalHead = super.render();

    const filterHeadChildren = (children) =>
      React.Children.toArray(children).reduce((accumulator, child) => {
        if (!child) {
          return accumulator;
        }

        if (child.type === React.Fragment) {
          accumulator.push(...filterHeadChildren(child.props?.children || []));
          return accumulator;
        }

        if (isExecutableScript(child)) {
          return accumulator;
        }

        accumulator.push(child);
        return accumulator;
      }, []);

    return React.cloneElement(
      originalHead,
      originalHead.props,
      filterHeadChildren(originalHead.props?.children)
    );
  }
}

class NextScriptOverride extends NextScript {
  getDynamicChunks = (files) => {
    const {
      dynamicImports,
      assetPrefix,
      isDevelopment: isDevContext,
      devOnlyCacheBusterQueryString
    } = this.context;

    return dynamicImports.map((file) => {
      if (!file.endsWith('.js') || files.allFiles.includes(file)) return null;
      return (
        <script
          async={!isDevContext && !this.props.disablePreloadJS}
          defer={this.props.disablePreloadJS}
          key={file}
          src={`${assetPrefix}/_next/${encodeURI(
            file
          )}${devOnlyCacheBusterQueryString}`}
          nonce={this.props.nonce}
          crossOrigin={this.props.crossOrigin || process.env.__NEXT_CROSS_ORIGIN}
        />
      );
    });
  };

  getScripts = (files) => {
    const {
      assetPrefix,
      buildManifest,
      isDevelopment: isDevContext,
      devOnlyCacheBusterQueryString
    } = this.context;
    const normalScripts = files.allFiles.filter((file) => file.endsWith('.js'));
    const lowPriorityScripts = buildManifest?.lowPriorityFiles?.filter((file) =>
      file.endsWith('.js')
    );
    return [...normalScripts, ...(lowPriorityScripts || [])].map((file) => (
      <script
        key={file}
        src={`${assetPrefix}/_next/${encodeURI(file)}${devOnlyCacheBusterQueryString}`}
        nonce={this.props.nonce}
        async={!isDevContext && !this.props.disablePreloadJS}
        defer={this.props.disablePreloadJS}
        crossOrigin={this.props.crossOrigin || process.env.__NEXT_CROSS_ORIGIN}
      />
    ));
  };

  render() {
    if (this.props.isBot) {
      return null;
    }
    return super.render();
  }
}

// In development fallback to default behavior
let EffectiveHead = NextHeadOverride;
let EffectiveScript = NextScriptOverride;
if (isDevelopment) {
  EffectiveHead = Head;
  EffectiveScript = NextScript;
}

export { EffectiveHead as NextHeadOverride, EffectiveScript as NextScriptOverride };
