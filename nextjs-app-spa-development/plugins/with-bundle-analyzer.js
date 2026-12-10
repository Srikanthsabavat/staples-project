const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = (nextConfig = {}) => ({
  ...nextConfig,
  webpack: (config, options) => {
    const { isServer } = options;

    if (!isServer) {
      config.plugins.push(
        new BundleAnalyzerPlugin({ generateStatsFile: true })
      );
    }

    if (typeof nextConfig.webpack === 'function') {
      return nextConfig.webpack(config, options);
    }

    return config;
  }
});
