const path = require('path');
const config = require('config');
const { parseDomainRoutes } = require('./src/server/utils/parse-generated-routes');
const { makeLeanPreload } = require('./src/server/utils/custom-link-headers');
const transpilePackages = require('./plugins/with-transpile');
const getModuleAliases = require('./plugins/with-module-aliases');

const { ANALYZE_WEBPACK, NODE_ENV } = process.env;
const isProd = NODE_ENV === 'production';
const projectDynamic = path.resolve(__dirname, 'src/components/dynamic-nextjs-wrapper.js');

const routesFilePath = config.get('routesFilePath');

let domainRoutes;
try {
  domainRoutes = require(routesFilePath);
} catch (err) {
  // eslint-disable-next-line no-console
  console.log(`Unable to load routes file at ${routesFilePath}, ${err}`);
}

const {
  flatDomainRoutes,
  redirectRules
} = parseDomainRoutes(domainRoutes);

const rewriteRules = flatDomainRoutes.map(({ name, pattern }) => ({
  source: pattern,
  destination: `/${name}`
}));

const LogCompilationPlugin = class {
  constructor(name) {
    this.name = name;
  }

  apply(compiler) {
    compiler.hooks.beforeRun.tap('LogCompilationPlugin', () => {
      console.log(`[next][${this.name}] beforeRun (target=${compiler.options.target})`);
    });
    compiler.hooks.compilation.tap('LogCompilationPlugin', () => {
      console.log(`[next][${this.name}] compilation start`);
    });
    compiler.hooks.done.tap('LogCompilationPlugin', (stats) => {
      const ms = Math.round(stats.endTime - stats.startTime);
      let timeStr;

      if (ms < 5000) {
        // Less than 5 seconds - show in ms
        timeStr = `${ms}ms`;
      } else if (ms < 120000) {
        // 5 seconds to 2 minutes - show in seconds
        const seconds = (ms / 1000).toFixed(1);
        timeStr = `${seconds}s`;
      } else {
        // More than 2 minutes - show in minutes + seconds + ms
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        const remainingMs = ms % 1000;
        timeStr = `${minutes}m ${seconds}s ${remainingMs}ms`;
      }

      console.log(`[next][${this.name}] done in ${timeStr}`);
    });
  }
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Strict Mode helps identify legacy patterns but may show many warnings during migration
  //
  // What it detects:
  // - Deprecated lifecycle methods (componentWillMount, componentWillReceiveProps, etc.)
  // - Legacy context API usage
  // - Unsafe side effects in render methods
  // - Double-invokes effects to detect side effects (dev only)
  // - Detects unexpected side effects like setState in render
  // - Identifies components with duplicate keys in lists
  // - Warns about updates during rendering of different components
  // - Flags deprecated findDOMNode usage
  // - Identifies legacy string refs
  // NOTE: Only shows warnings in DEVELOPMENT, never affects production builds
  reactStrictMode: false, // TODO: Enable after React 18 migration is complete

  // Allow cross-origin dev requests from custom local hostnames
  allowedDevOrigins: [
    'localhost.staples.com',
    'l.staples.com',
    'localhost.staplesadvantage.com',
    'l.staplesadvantage.com'
  ],

  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },

  // Suppress verbose logging during Next.js 15 upgrade phase
  // Remove or adjust these settings once migration to 'use client'/'use server' is complete
  logging: {
    fetches: {
      fullUrl: false, // Don't log full URLs of fetch requests
    },
  },

  onDemandEntries: {
    maxInactiveAge: 60 * 1000, // Keep pages in memory for 60s (default: 15s) - reduces rebuild noise
    pagesBufferLength: 5, // Buffer size for preloaded pages
  },

  compiler: {
    styledComponents: {
      ssr: true,
      displayName: isProd, // readable in dev, smaller in prod
      fileName: isProd,
      minify: isProd,
      transpileTemplateLiterals: true,
      pure: true
    }
  },
  experimental: {
  // optimizeCss off: critters added per-request TTFB on dynamic SSR (A/B confirmed). Do not re-enable.
    optimizeCss: false,
  },
  rewrites: async () => rewriteRules,
  redirects: async () => redirectRules,
  headers: async () => [{
    source: '/(.*?)',
    headers: [
      {
        key: 'Link',
        value: makeLeanPreload()
      }
    ]
  }],

  poweredByHeader: false,

  publicRuntimeConfig: {
    domainRoutes: flatDomainRoutes,
    defaultDomain: config.get('defaultDomain'),
    fullHostName: config.get('fullHostName'),
    spaRefreshTimeoutInSeconds: config.get('spaRefreshTimeoutInSeconds'),
    // appleItunesAppId: config.get('appleItunesAppId')
  },

  serverRuntimeConfig: {
    domainHostNames: config.get('domainServers').reduce((hostNameMap, domainServerConfig) => {
      hostNameMap[domainServerConfig.name] = domainServerConfig.hostName;
      return hostNameMap;
    }, {}),
    botUserAgents: config.get('botUserAgents') || [],
    nudataConfigBaseUrl: config.get('ccConfig.nudataConfigurations.CHECKOUT_NUDATA_BASEURL') || '',
    idmConfig: config.get('idmConfig') || {}
  },

  useFileSystemPublicRoutes: false,

  transpilePackages,
  webpack: (webpackConfig, { isServer, webpack, dev: isDev, nextRuntime }) => {

    const sass = require('sass');
    const MiniCssExtractPlugin = require('mini-css-extract-plugin');

    const isSassDeprecationWarning = (warning) => {
      const message = `${warning?.message || ''} ${warning?.details || ''}`.toLowerCase();
      const file = `${warning?.module?.resource || ''}`.toLowerCase();
      return (
        (message.includes('sass') && message.includes('deprecation')) ||
        message.includes('dart sass') ||
        message.includes('mixed-decls deprecation is obsolete') ||
        file.endsWith('.scss') ||
        file.endsWith('.sass')
      );
    };

    // Filter out React Server Components and RSC-related warnings during upgrade phase
    // These warnings will reappear once 'use client'/'use server' directives are added
    const isUpgradePhaseMigrationWarning = (warning) => {
      const message = `${warning?.message || ''} ${warning?.details || ''}`.toLowerCase();

      return (
        // React 18 Strict Mode warnings (from double-invocation)
        message.includes('was not wrapped in act') ||
        // Server Components warnings and RSC errors
        message.includes('use client') ||
        message.includes('use server') ||
        message.includes('server component') ||
        message.includes('client component') ||
        message.includes('cannot use') ||
        // Hydration mismatch warnings (common during migration)
        message.includes('did not match') ||
        message.includes('hydration') ||
        // Module system warnings
        message.includes('cjs only') ||
        message.includes('esmodule') ||
        // Common upgrade warnings
        message.includes('experimental')
      );
    };

    webpackConfig.ignoreWarnings = [
      ...(webpackConfig.ignoreWarnings || []),
      (warning) => isSassDeprecationWarning(warning),
      (warning) => isUpgradePhaseMigrationWarning(warning)
    ];

    // Explicitly set Webpack target for current Node.js version
    if (isServer) {
      webpackConfig.target = 'node22'; // Explicitly target Node.js 22 for server builds

      // Fix PDF.js SSR issue - replace pdfjs-dist with empty module on server
      // This prevents "Cannot set properties of undefined (setting 'workerSrc')" error
      webpackConfig.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /pdfjs-dist/,
          require.resolve('./src/shims/pdfjs-server-shim.js')
        )
      );
    }

    // TypeScript extensions
    webpackConfig.resolve.extensions.push('.ts', '.tsx');
    if (!webpackConfig.resolve.extensions.includes('.jsx')) {
      webpackConfig.resolve.extensions.push('.jsx');
    }

    const who = nextRuntime === 'edge' ? 'edge-runtime' : (isServer ? 'server' : 'client');
    webpackConfig.plugins.push(new LogCompilationPlugin(who));

    const nodeModulesPath = path.resolve(__dirname, 'node_modules');

    webpackConfig.resolve.alias = getModuleAliases({
      nodeModulesPath,
      projectDynamic,
      existingAliases: webpackConfig.resolve.alias,
    });

    const regexJSCssModules = /\.style\.js$/;
    const regexLikeCss = /\.(css|scss|sass)$/;

    webpackConfig.module.parser = { ...webpackConfig.module.parser,
      ...{ javascript: { url:'relative',
        commonjsMagicComments: true } } };

    if (webpackConfig.module.generator['asset']) {
      webpackConfig.module.generator['asset/resource'] = webpackConfig.module.generator['asset'];
      webpackConfig.module.generator['asset/source'] = webpackConfig.module.generator['asset'];
      delete webpackConfig.module.generator['asset'];
    }
    const imageRule = webpackConfig.module.rules.find(
      (rule) => rule && rule.loader === 'next-image-loader'
    );
    if (imageRule) {
      imageRule.issuer = imageRule.issuer || {};
      imageRule.issuer.not = [regexJSCssModules, regexLikeCss];
      imageRule.exclude = [
        /[\\/]staples-ui[\\/]dist[\\/]assets[\\/]/,
        /[\\/]@euf[\\/][^/\\]+[\\/]assets[\\/]/,
        /[\\/]@euf[\\/]ele-tpv/,
        /[\\/]@ecuf[\\/][^/\\]+[\\/]assets[\\/]/,
        /[\\/]@ecuf[\\/]tpv-ui-client[\\/]/,
      ];
    }

    // ================================================================
    // HYBRID MODE TRANSPILATION (DEFAULT)
    // ================================================================
    // CURRENT MODE: HYBRID (Single build serving both ES5 and ES6 browsers)
    //
    // This is the recommended configuration for maximum browser compatibility
    // with a single .next build output. No separate builds required.
    //
    // HOW IT WORKS:
    //   - Babel transpiles ES6 syntax → ES5 (arrow functions, classes, etc.)
    //   - Next.js handles polyfills automatically via nomodule strategy
    //   - Single .next directory serves ALL supported browsers
    //   - Modern browsers (~95%) get optimized bundles
    //   - Legacy browsers (~5%) get ES5 + automatic polyfills from Next.js
    //
    // WHY NO CORE-JS:
    //   - Next.js 15 includes built-in polyfills (Promise, fetch, Object.assign, etc.)
    //   - Uses nomodule strategy: legacy browsers auto-load polyfill bundle
    //   - Our Babel config only does SYNTAX transforms, not polyfilling
    //   - Adding core-js would duplicate what Next.js already provides
    //
    // BROWSER SUPPORT (from .browserslistrc [production]):
    //   Chrome 49+, Firefox 52+, Safari 10+, Edge 16+
    //   Samsung 5+, Opera 36+, iOS Safari 10+
    //   NO IE11 support
    //
    // BUILD COMMAND:
    //   npm run build  -> Single hybrid build (serves all browsers)
    //
    // ================================================================
    // TO SWITCH TO ES6 ONLY (Future optimization):
    // ================================================================
    // When legacy browser traffic drops below 1-2%, switch to ES6-only
    // for ~20-30% smaller bundles:
    //
    // Step 1: Update .browserslistrc
    //   - Rename [modern] section to [production]
    //   - Delete or comment out old [production] section
    //
    // Step 2: Rebuild and test
    //   npm run build
    //   Test on Chrome 61+, Firefox 60+, Safari 11+, Edge 16+
    //
    // BUNDLE SIZE COMPARISON:
    //   Hybrid (ES5):  ~450KB gzipped (current - all browsers)
    //   ES6-only:      ~350KB gzipped (~20-30% smaller)
    // ================================================================

    // eslint-disable-next-line no-console
    console.log('[next][babel] Build mode: HYBRID (ES5 compatible, serves all browsers)');

    webpackConfig.module.rules.push({
      enforce: 'pre',
      test: /\.[jt]sx?$/,
      include: [
        path.resolve(__dirname, 'node_modules/@euf'),
        path.resolve(__dirname, 'node_modules/@ecuf'),
        // Add workspace-modules for all potential UI clients for local debugging
        path.resolve(__dirname, 'workspace-modules'),
        // add more packages here ONLY if they contain Flow types, ES6+, JSX
        // path.resolve(__dirname, 'node_modules/@ecuf/another-pkg'),
      ],
      // Exclude large compiled libraries that don't need Babel processing
      exclude: [
        /node_modules\/pdfjs-dist\//, // Exclude PDF.js - already compiled and large (>500KB)
        /node_modules\/.*\.min\.js$/, // Exclude already minified files
        /node_modules\/.*\.worker\.js$/, // Exclude web workers
      ],
      use: [{
        loader: require.resolve('babel-loader'),
        options: {
          babelrc: false,
          configFile: false,
          presets: [
            // HYBRID MODE: Uses [production] targets from .browserslistrc (ES5 compatible)
            // Targets: Chrome 49+, Firefox 52+, Safari 10+, Edge 16+ (no IE11)
            [require.resolve('@babel/preset-env'), {
              // Uses [production] targets from .browserslistrc automatically
              // To switch to ES6-only: update .browserslistrc [production] to [modern] targets

              // NOTE: Polyfills are handled by Next.js automatically via nomodule strategy
              // We only need syntax transforms here (ES6 → ES5, arrow functions, classes, etc.)
              // DO NOT use useBuiltIns: 'usage' - it requires core-js and duplicates Next.js polyfills
              useBuiltIns: false,
              modules: false, // Preserve ES modules for tree-shaking
              loose: false, // Spec-compliant transforms (more compatible)
              bugfixes: true, // Apply targeted fixes for browser bugs
            }],
            [require.resolve('@babel/preset-react'), {
              runtime: 'automatic'
            }],
            [require.resolve('@babel/preset-typescript'), {
              allExtensions: true,
              isTSX: true,
              allowDeclareFields: true
            }]
          ],
          plugins: [
            [require.resolve('@babel/plugin-transform-flow-strip-types')]
            // For runtime helpers deduplication (optional, reduces bundle size):
            // [require.resolve('@babel/plugin-transform-runtime'), {
            //   corejs: 3,
            //   helpers: true,
            //   regenerator: true,
            // }],
          ]
        }
      }]
    });

    // Handle large pre-compiled libraries (PDF.js, etc.) — skip Babel but keep as JS module.
    // NOTE: Do NOT use type: 'asset/resource' — that converts JS imports to URL strings,
    // breaking require("pdfjs-dist") in react-pdf. The babel-loader exclude rule
    // (line ~361) already skips pdfjs-dist from transpilation.
    webpackConfig.module.rules.push({
      test: /pdfjs-dist.*\.(js|mjs)$/,
      type: 'javascript/auto',
      resolve: {
        fullySpecified: false,
      },
    });

    webpackConfig.module.rules.push({
      test: /\.(png|jpg|jpeg|gif|webp)$/i,
      include: [
        /[\\/]staples-ui[\\/]dist[\\/]assets[\\/]/,
        /[\\/]staples-ui[\\/]dist[\\/]styles[\\/]ele-ui[\\/]assets[\\/]/,
        /[\\/]@euf[\\/][^\\/]+[\\/]assets[\\/]/,
        /[\\/]@ecuf[\\/][^\\/]+[\\/]assets[\\/]/,
      ],
      type: 'asset/inline',
    });

    // const styleOrExtract = isServer ? null : (isDev ? 'style-loader' : MiniCssExtractPlugin.loader);
    // const styleOrExtract = isServer ? null : 'style-loader';

    const styleOrExtract = isServer
      ? null
      : (isDev ? require.resolve('style-loader') : MiniCssExtractPlugin.loader);

    const urlFilter = (url/*, resourcePath*/) => !url.startsWith('/sbd/electrode-common/sba/images');

    // treat @euf/@ecuf component SCSS as modules, except obvious global files
    const MODULE_PATHS = [
      /node_modules[\\/]@euf[\\/]/,
      /node_modules[\\/]@ecuf[\\/]/,
      /workspace-modules[\\/]/
    ];
    const NON_HASH_MODULE_PATHS = [
      /node_modules[\\/]@euf[\\/]ele-hf[\\/]/,
      /node_modules[\\/]@ecuf[\\/]lpd-ui-client[\\/]/,
      /workspace-modules[\\/]lpd-ui-client[\\/]/
    ];
    const MODULE_DENY = /\.(global|variables|mixins|base|reset)\.(scss|sass)$/i;

    // Plain global .css (e.g. react-perfect-scrollbar)
    webpackConfig.module.rules.push({
      test: /\.css$/i,
      use: [
        ...(styleOrExtract ? [styleOrExtract] : []),
        {
          loader: require.resolve('css-loader'),
          options: {
            esModule: false,
            url: { filter: urlFilter },
            modules: false,
            importLoaders: 0,
            sourceMap: isDev,
          },
        },
      ],
    });

    // Global SCSS (no modules): *.scss/*.sass (but not *.module.*)
    webpackConfig.module.rules.push({
      test: /\.(scss|sass)$/i,
      sideEffects: true,
      use: [
        ...(styleOrExtract ? [styleOrExtract] : []),
        {
          loader: require.resolve('css-loader'),
          options: {
            url: { filter: urlFilter },
            importLoaders: 1,
            sourceMap: isDev,
            modules: {
              // Enable modules if file is *.module.* OR it’s inside @euf/@ecuf and not a globals-ish filename
              auto: (resPath) =>
                /\.module\.(scss|sass)$/i.test(resPath) ||
                (MODULE_PATHS.some((rx) => rx.test(resPath)) && !MODULE_DENY.test(resPath)),
              localIdentName: '[name]__[local]',
              getLocalIdent: (loaderContext, _localIdentName, localName) => {
                const resourcePath = loaderContext && loaderContext.resourcePath ? loaderContext.resourcePath : '';
                if (NON_HASH_MODULE_PATHS.some((rx) => rx.test(resourcePath))) {
                  const fileName = path.basename(resourcePath, path.extname(resourcePath));
                  return `${fileName}__${localName}`;
                }
                return null;
              },
              localIdentHashSalt: process.env.CSS_SALT || 'ecuf-next15',
              exportOnlyLocals: isServer, // important for SSR build
            },
          },
        },
        {
          loader: require.resolve('sass-loader'),
          options: {
            implementation: sass,
            sourceMap: isDev,
            sassOptions: {
              includePaths: [
                path.resolve(__dirname, 'node_modules/@euf/ele-hf'),
                path.resolve(__dirname, 'node_modules/@ecuf/lpd-ui-client')
              ],
              quietDeps: true,
              logger: sass.Logger.silent,
              silenceDeprecations: [
                'import', 'legacy-js-api', 'global-builtin', 'slash-div', 'strict-unary'
              ],
              importer(url) {
                if (url.startsWith('node_modules/staples-ui/src/')) {
                  return {
                    file: url.replace(
                      'node_modules/staples-ui/src/',
                      'node_modules/staples-ui/dist/',
                    )
                  };
                }

                if (url.startsWith('staples-ui/src/')) {
                  return {
                    file: url.replace(
                      'staples-ui/src/',
                      'node_modules/staples-ui/dist/',
                    )
                  };
                }

                return null;
              },
            },
          },
        },
      ],
    });

    // Moment locale reduction
    const MomentLocalesPlugin = require('moment-locales-webpack-plugin');

    webpackConfig.plugins.push(new MomentLocalesPlugin({
      localesToKeep: ['es-us', 'fr-ca'],
    }));

    // Ignore all locale files of date-fns except en-US
    if (isDev) {
      webpackConfig.watchOptions = {
        ignored: [
          '**/.git/**',
          '**/.next/**',
          'node_modules/!(?:@euf|@ecuf)/**'
        ]
      };
    }

    // euf/ecuf transpilation + string-replace adjustments
    const eufPackages = [
      'cc-ui-cart',
      'ars-ui-components',
      'cc-ui-common',
      'list-ui-components',
      'cc-ui-payment',
      'ele-idm',
      'ele-project-lpdcomponents',
      'ele-ptd-ui',
      'ele-qna',
      'ele-review',
      'ele-tpv-ui',
      'ele-tpv',
      'ele-user'
    ];

    webpackConfig.module.rules.push({
      enforce: 'pre',
      test: /\.(js|jsx|ts|tsx)$/,
      include: [
        path.resolve(__dirname, 'node_modules/@euf'),
        path.resolve(__dirname, 'node_modules/@ecuf'),
        path.resolve(__dirname, 'workspace-modules')
      ],
      use: {
        loader: 'string-replace-loader',
        options: {
          multiple: [
            // @euf/<pkg>/(dist|lib)/...  ->  @euf/<pkg>/src/...
            {
              search: new RegExp(
                `(from +|import\\(\\s*|require\\()(\\/\\*[\\/*:"'\\s\\w-@]+\\*\\/\\s*)?(['"])@euf\\/(${eufPackages.join('|')})\\/(dist|lib)\\/`,
                'g'
              ),
              replace: (m, a, _mc, q, pkg) => `${a}${q}@euf/${pkg}/src/`
            },
            // bare @euf/<pkg> -> @euf/<pkg>/src
            {
              search: new RegExp(
                `(from +|import\\(\\s*|require\\()(\\/\\*[\\/*:"'\\s\\w-@]+\\*\\/\\s*)?['"]@euf\\/(${eufPackages.join('|')})['"]`,
                'g'
              ),
              replace: (m, a, _mc, pkg) => `${a}'@euf/${pkg}/src'`
            }
          ]
        }
      }
    });
    if (!isServer && !isDev) {
      // Let Next handle CSS minification since optimizeCss is true
      webpackConfig.plugins.push(
        new MiniCssExtractPlugin({
          filename: 'static/css/[name].[contenthash:8].css',
          chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
          ignoreOrder: false,
        })
      );
    }
    /*
    const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
    if (!isDev) {
      webpackConfig.optimization = webpackConfig.optimization || {};
      webpackConfig.optimization.minimizer = webpackConfig.optimization.minimizer || [];
      webpackConfig.optimization.minimizer.push(
        new CssMinimizerPlugin()
      );
      webpackConfig.plugins.push(new MiniCssExtractPlugin({
        filename: 'static/css/[id].[contenthash].css',
        ignoreOrder: true,
      }));
    }
*/
    webpackConfig.module.rules.push({
      test: /\.svg$/,
      oneOf: [
        {
          // If you import it from JS/TS, run it through SVGR:
          issuer: /\.[jt]sx?$/,
          exclude: [
            /[\\/]@euf[\\/]ele-tpv/,
            /[\\/]@ecuf[\\/]tpv-ui-client[\\/]/,
          ],
          use: [
            {
              loader: '@svgr/webpack',
              options: {
                icon: true,
              },
            }
          ]
        },
        {
          // Otherwise (e.g. from CSS/SCSS), treat it as a file:
          type: 'asset/resource',
          generator: {
            filename: 'static/media/[name].[hash][ext]'
          }
        }
      ]
    });

    // asset/resource fallback for images that next-image-loader is explicitly excluded from.
    // IMPORTANT: Must be scoped to only those excluded paths — matching all images here
    // causes next-image-loader to fire AND this rule to fire on the same file. webpack 5
    // then emits two copies: the valid binary (from next-image-loader) and a corrupt file
    // containing the JS module text output of next-image-loader (from asset/resource),
    // and the import ends up referencing the corrupt copy.
    webpackConfig.module.rules.push({
      test: /\.(png|jpe?g|gif|bmp|webp|avif)$/,
      type: 'asset/resource',
      include: [
        /[\\/]@euf[\\/]ele-tpv[\\/]/,
        /[\\/]@ecuf[\\/][^/\\]+[\\/]assets[\\/]/,
        /[\\/]@ecuf[\\/]tpv-ui-client[\\/]/,
      ],
      generator: {
        filename: 'static/media/[name].[hash][ext]'
      }
    });

    webpackConfig.module.rules.push({
      test: /\.(woff2?|eot|ttf|otf)$/,
      type: 'asset/resource',
      generator: { filename: 'static/fonts/[name].[hash][ext]' }
    });

    // Strip lazysizes requires from sub-modules
    webpackConfig.module.rules.push({
      test: /\.js(x)?$/,
      include: [
        /@euf/
      ],
      use: {
        loader: 'string-replace-loader',
        options: {
          multiple: [
            {
              search: /require\('lazysizes'\)/gm,
              replace: () => ''
            },
            {
              search: /require\('lazysizes\/plugins\/attrchange\/ls.attrchange\.js'\)/gm,
              replace: () => ''
            },
            {
              search: /require\('lazysizes\/plugins\/respimg\/ls.respimg'\)/gm,
              replace: () => ''
            }
          ]
        }
      }
    });

    // Legacy migration string replaces for @euf
    const anchorRegexString = '<a(?=([ \\r\\n][\\s\\S]*)?>)';
    webpackConfig.module.rules.push({
      test: /\.(js|jsx|ts|tsx)$/,
      include: [
        path.resolve(__dirname, 'node_modules/@euf'),
        path.resolve(__dirname, 'workspace-modules')
      ],
      use: {
        loader: 'string-replace-loader',
        options: {
          multiple: [
            {
              search: new RegExp(`^[ \\t]*import(?= [\\s\\S]*${anchorRegexString})`, 'm'),
              replace: 'import NextLink from "@ecuf/common/src/components/link";\nimport'
            },
            {
              search: new RegExp(anchorRegexString, 'g'),
              replace: '<NextLink'
            },
            {
              search: /<\/a>/g,
              replace: '</NextLink>'
            },
            {
              search: /^[ \t]*import loadable from ['"]@loadable\/component['"];?/m,
              replace: 'import loadable from "@ecuf/common/src/components/dynamic";'
            },
            {
              search: /\.getWrappedInstance(\(\))?/g,
              replace: ''
            },
            {
              search: /(\.|\[['"])?Analytics(['"]\])?(\.|\[['"])global(['"]\])?(\.|\[['"])visitor(['"]\])?(\.|\[['"])expType(['"]\])? *= *['"]Electrode['"];?/g,
              replace: '.Analytics.global.visitor.expType = "Nextjs";'
            }
          ]
        }
      }
    });

    webpackConfig.module.rules.push({
      enforce: 'pre',
      test: /\.[jt]sx?$/,
      include: [
        path.resolve(__dirname, 'node_modules/@euf'),
        path.resolve(__dirname, 'node_modules/@ecuf'),
        path.resolve(__dirname, 'workspace-modules')
      ],
      use: [{
        loader: 'string-replace-loader',
        options: {
          multiple: [
            {
              // add legacyBehavior to every opening <Link ...>
              search: /<NextLink(\s+)([^>]*?)>/g,
              replace: '<NextLink$1legacyBehavior prefetch={false} $2>'
            }
          ]
        }
      }]
    });

    // eslint-disable-next-line no-console
    console.log('Running Webpack version:', webpack.version);

    return webpackConfig;
  }
};

const plugins = [];

if (ANALYZE_WEBPACK === 'true') {
  const withBundleAnalyzer = require('./plugins/with-bundle-analyzer');

  plugins.push(withBundleAnalyzer);
}

module.exports = plugins.length
  ? require('next-compose-plugins')(plugins, nextConfig)
  : nextConfig;
