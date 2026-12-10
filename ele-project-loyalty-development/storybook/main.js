const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const path = require("path");

module.exports = {
  "stories": [
    "../stories/**/*.stories.mdx",
    "../stories/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    // 'storybook-addon-mock/register'
  ],
  "framework": "@storybook/react",
  staticDirs: ['../public'],
  webpackFinal: async (config, { configType }) => {
    // `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
    // You can change the configuration based on that.
    // 'PRODUCTION' is used when building the static version of storybook.
    config.watch = false;
    config.devServer = { hot: false };

    // Make whatever fine-grained changes you need
    config.module.rules.push({
      test: /\.scss$/,
      // include: path.resolve(__dirname, 'stories'),
      use: [
        MiniCssExtractPlugin.loader,
        {
          loader: 'css-loader',
          options: {
            // localIdentName: "[name]__[local]",
            modules: {
              mode: "local",
              localIdentName: "[name]__[local]"
            },
          }
        },
        {
          loader: 'sass-loader',
          options: {
          //   sassOptions: {
              includePaths: ['stories', path.join(path.dirname(module.filename), 'node_modules')]
          //   }
          }
        }
      ],
      // include: path.resolve(__dirname, '../'),
    });

    config.module.rules.push({
      test: /\.mjs$/,
      // include: path.resolve(__dirname,'./'),
      exclude: /node_modules\/(?!(@mswjs|headers-polyfill))/,
      type: 'javascript/auto', // This is important to handle .mjs files correctly
      use: {
        loader: 'babel-loader',
        options: {
          presets: ['@babel/preset-env'],
        },
      }
    })

    // config.module.rules.push({
    //   test: /\.(png|woff|woff2|eot|ttf|svg)$/,
    //   use: [ {
    //     loader: 'file-loader',
    //     query: { name: '[name].[ext]'}
    //   } ],
    //   include: path.resolve(__dirname,'./')
    // });

    // config.resolve.modules = ['node_modules']
 
    config.resolve.alias = { ...config.resolve.alias,
      'react': path.resolve(__dirname, '../node_modules/react'),
      'react-dom': path.resolve(__dirname, '../node_modules/react-dom'),
      'styled-components': path.resolve(__dirname, '../node_modules/styled-components')
    }

    config.plugins = [...config.plugins, new MiniCssExtractPlugin()];

    config.watch = false;
    config.watchOptions.ignored = ['**/node_modules', '/packages'];

    // Return the altered config
    return config;
  },
}