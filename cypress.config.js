const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // Substitua pelo projectId gerado pelo Cypress Cloud ao conectar o projeto.
  // O link público ficará em: https://cloud.cypress.io/projects/<projectId>
  projectId: "SEU_PROJECT_ID",
  allowCypressEnv: false,
  video: true,
  screenshotsFolder: "cypress/screenshots",
  videosFolder: "cypress/videos",

  e2e: {
    baseUrl: "http://lojaebac.ebaconline.art.br",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
