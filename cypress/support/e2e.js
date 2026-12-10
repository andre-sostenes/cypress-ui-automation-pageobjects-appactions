import "./commands";
import "./appActions";

Cypress.on("uncaught:exception", () => {
  return false;
});
