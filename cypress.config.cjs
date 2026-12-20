const { defineConfig } = require('cypress');
module.exports = defineConfig({
  e2e: { baseUrl: 'http://127.0.0.1:5173', specPattern: 'cypress/e2e/**/*.cy.js', supportFile: false },
  video: true,
  screenshotOnRunFailure: true,
  defaultCommandTimeout: 10000
});
