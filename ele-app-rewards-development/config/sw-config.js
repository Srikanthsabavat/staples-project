module.exports = {
	cache: {
		cacheId: "ele-app-rewards",
		runtimeCaching: [{
			handler: "fastest",
			urlPattern: "\/$"
		}],
		staticFileGlobs: ["dist/**/*"]
	},
	manifest: {
		background: "#FFFFFF",
		title: "ele-app-rewards",
		short_name: "PWA",
		theme_color: "#FFFFFF",
		logo: "images/staples.png"
	}
};
