module.exports = {
  cache: {
    cacheId: "ele-app-rplus",
    runtimeCaching: [{
      handler: "fastest",
      urlPattern: "\/$"
    }],
    staticFileGlobs: ["dist/**/*"]
  },
  manifest: {
    background: "#FFFFFF",
    title: "ele-app-rplus",
    short_name: "PWA",
    theme_color: "#FFFFFF",
    logo: "images/staples_new.png"
  }
};
