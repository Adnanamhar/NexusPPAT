const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    viewportWidth: 1280,
    viewportHeight: 720,
    scrollBehavior: "center",
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 30000,
    requestTimeout: 15000,
    responseTimeout: 15000,
    video: false,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",
    chromeWebSecurity: false,
    setupNodeEvents(on, config) {
      on("before:browser:launch", (browser, launchOptions) => {
        if (browser.family === "chromium" && browser.name !== "electron") {
          if (browser.isHeadless) {
            launchOptions.args.push("--window-size=1440,900");
          } else {
            launchOptions.args.push("--start-fullscreen");
            launchOptions.args.push("--no-first-run");
            launchOptions.args.push("--no-default-browser-check");
          }
        }
        return launchOptions;
      });
      return config;
    },
  },
});

