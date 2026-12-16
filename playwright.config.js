const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
	testDir: "./tests",
	fullyParallel: true,
	use: {
		baseURL: "http://127.0.0.1:8817",
	},
	webServer: {
		command: "node scripts/serve.js",
		url: "http://127.0.0.1:8817",
		reuseExistingServer: !process.env.CI,
	},
	projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
