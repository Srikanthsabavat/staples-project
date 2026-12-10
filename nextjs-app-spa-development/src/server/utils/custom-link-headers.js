const fs = require('fs');
const path = require('path');

const preConnectLinkList = [
  {
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://assets.staples-static.com'
  },{
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://smetrics.staples.com'
  }, {
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://bam.nr-data.net'
  }, {
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://staples.btttag.com'
  }, {
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://edge.fullstory.com'
  },{
    type: 'preconnect',
    crossorigin: 'anonymous',
    url: 'https://rs.fullstory.com'
  }
];

// Commenting out same-origin font preloads as they provide minimal benefit
// const criticalFontUrls = [
//   'https://www.staples.com/_next/static/assets/motivasans-regular-webfont.woff2',
//   'https://www.staples.com/_next/static/assets/motivasans-light-webfont.woff2',
//   'https://www.staples.com/_next/static/assets/motivasans-medium-webfont.woff2',
//   'https://www.staples.com/_next/static/assets/motivasans-bold-webfont.woff2',
//   'https://www.staples.com/_next/static/assets/motivasans-extrabold-webfont.woff2'
// ];

  /**
   * Extract CSS preloads from the build manifest.
   * @returns {string} Link headers for CSS preloads.
   */
function cssPreloadsFromManifest() {
  try {
    const manifestPath = path.join(process.cwd(), '.next', 'build-manifest.json');
    const json = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

    // collect unique CSS files across all pages
    const files = new Set();
    const pages = json.pages || {};
    for (const k of Object.keys(pages)) {
      for (const f of pages[k] || []) {
        if (typeof f === 'string' && f.endsWith('.css')) files.add(`/_next/${f}`);
      }
    }
    // some Next versions also expose a top-level "cssFiles"
    for (const f of json.cssFiles || []) files.add(`/_next/${f}`);

    return [...files].map(href => `<${href}>; rel=preload; as=style`).join(', ');
  } catch {
    return ''; // manifest not there yet in dev or early build steps
  }
}

/**
 * Extract CSS preloads from the build manifest.
 * @returns {string} Link headers for CSS preloads.
 */
function makeLeanPreload() {
  const hints = [];

  // 1) Preconnects for external domains (keep this lean)
  for (const { url, crossorigin } of preConnectLinkList) {
    hints.push(`<${url}>; rel=preconnect; crossorigin=${crossorigin}`);
  }

  // 2) Critical fonts - disabled for same-origin fonts as they provide minimal benefit
  // Uncomment and populate if you add cross-origin fonts in the future
  // for (const href of criticalFontUrls) {
  //   hints.push(`<${href}>; rel=preload; as=font; type="font/woff2"; crossorigin`);
  // }

  // 3) Main CSS files discovered from the build manifest (if available)
  const cssHints = cssPreloadsFromManifest();
  if (cssHints) hints.push(cssHints);

  return hints.join(', ');
}

// Export both the function and a legacy default so your old import still works.
module.exports = { makeLeanPreload };