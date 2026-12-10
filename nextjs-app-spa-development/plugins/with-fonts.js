module.exports = (nextConfig = {}) => ({
  ...nextConfig,
  webpack: (config, options) => {
    const { fontsFolder } = nextConfig;

    config.module.rules.push({
      // Use `url-loader` to place assets inline in the form of a data url if the asset is smaller
      // than 8192 bytes. Use the `file-loader` when the asset is larger.
      test: /\.(woff|woff2|eot|ttf|otf)$/,
      use: [{
        loader: 'url-loader',
        options: {
          limit: 8192,
          fallback: 'file-loader',
          esModule: false,
          name: '[name].[ext]',
          // Copy assets into the `outputPath`, relative to the `.next` folder. The `publicPath`
          // is appended to to the front of urls requesting the resource.
          outputPath: `static/${fontsFolder}`,
          publicPath: `/_next/static/${fontsFolder}`
        }
      }]
    });

    if (typeof nextConfig.webpack === 'function') {
      return nextConfig.webpack(config, options);
    }

    return config;
  }
});
