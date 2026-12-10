const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

module.exports = (nextConfig = {}) => ({
  ...nextConfig,
  webpack: (config, options) => {
    const { cssFolder } = nextConfig;
    const { isServer } = options;
    const dev = process.env.NODE_ENV === 'development';

     // Add CSS Minimizer only in production mode
    if (!dev) {
      config.optimization.minimize = true;
      config.optimization.minimizer.push(
        new CssMinimizerPlugin({
          minimizerOptions: {
            preset: [
              'default',
              { discardComments: { removeAll: true } },
            ],
          },
        })
      );
    }

    // Define the correct loader for CSS based on environment
    const cssLoader = isServer ? 'css-loader' : MiniCssExtractPlugin.loader;

    config.module.rules.push({
      test: /\.(scss|sass)$/,
      use: [
        cssLoader,
        {
          loader: 'css-loader',
          options: {
            // Skip relative paths to sbd/electrode-common/sba/images.
            url: (url) => !url.startsWith('/sbd/electrode-common/sba/images'),
            modules: {
              mode: (resourcePath) => /[\\/]staples-ui[\\/]/.test(resourcePath) ? 'global' : 'local',
              // This is the current class name scheme in all euf libs.
              localIdentName: '[name]__[local]',
              // Using this class name scheme will slim bundles in prod and provide better debugging
              // information in dev but would require eliminating the use of class name references
              // in js and in nested selectors in every repo. Aliasing to use `src/` folders is also
              // required for this.
              // localIdentName: process.env.NODE_ENV === 'production'
              //   ? '[hash:base64:10]'
              //   : '[path][name]__[local]'
              exportOnlyLocals: isServer
            },
            sourceMap: dev,
          }
        },
        {
          loader: 'sass-loader',
          options: {
            sourceMap: !isServer && dev,
            sassOptions: {
              quietDeps: true,
              verbose: false,
              logger: {
                warn: function(message) {
                  // Suppress Dart Sass deprecation warnings
                  if (message.includes('Deprecation') || 
                      message.includes('deprecated') ||
                      message.includes('Dart Sass')) {
                    return;
                  }
                  console.warn(message);
                }
              },
              importer(url) {
                if (url.startsWith('node_modules/staples-ui/src/')) {
                  return {
                    file: url.replace(
                      'node_modules/staples-ui/src/',
                      'node_modules/staples-ui/dist/',
                    )
                  }
                }

                if (url.startsWith('staples-ui/src/')) {
                  return {
                    file: url.replace(
                      'staples-ui/src/',
                      'staples-ui/dist/',
                    )
                  }
                }

                return null
              },
            }
          }
        },
        {
          loader: 'string-replace-loader',
          options: {
            // A lot of the euf libs import sass files with `node_modules` in the path or without a
            // `~` (e.g. `@import 'node_modules/@euf/...'`, `@import '../../node_modules/@euf'`,
            // `@import '@euf/...'`). This replaces `node_modules` with `~` and adds a `~` if it's
            // missing from @euf imports. `~` tells webpack to look in the project's `node_modules`.
            // See this link for more details:
            // https://github.com/webpack-contrib/sass-loader#resolving-import-at-rules.
            multiple: [
              {
                search: /^[ \t]*@import (['"])\S*@euf\//gm,
                replace: (match, capture1) => `@import ${capture1}~@euf/`
              }
            ]
          }
        }
      ].filter(Boolean)
    }, {
      test: /\.css$/,
      include: /react-perfect-scrollbar/,
      use: [cssLoader, 'css-loader'].filter(Boolean)
    });


    // Configure the MiniCssExtractPlugin for non-server & non-dev environments
    if (!isServer && !dev) {
      config.plugins.push(
        new MiniCssExtractPlugin({
          filename: `static/${cssFolder}/[name].[contenthash].css`,
          chunkFilename: `static/${cssFolder}/[id].[contenthash].css`,
        })
      );
    }

    if (typeof nextConfig.webpack === 'function') {
      return nextConfig.webpack(config, options);
    }

    return config;
  }
});
