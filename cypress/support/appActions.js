import "./commands";
import "./appActions";

Cypress.on("uncaught:exception", () => {
  return false;
});
Cypress.Commands.add("login", (email, senha) => {
  cy.contains("Profile").click();
  cy.get('[data-testid="email"]').type(email);
  cy.get('[data-testid="password"]').type(senha);
  cy.get('[data-testid="btnLogin"]').click();
});

Cypress.Commands.add("adcProduto", () => {
  cy.contains("Browse").click({ force: true });
  cy.get('[data-testid="productDetails"]', { timeout: 15000 }).should("exist");
  cy.get('[data-testid="productDetails"]').filter(":visible").first().click({ force: true });
  cy.get('[data-testid="addToCart"]', { timeout: 10000 }).should("exist").click({ force: true });
  cy.get('[data-testid="selectAddressOrContinueToPayment"]', { timeout: 10000 }).should("exist").click({ force: true });
  cy.get('[data-testid="completeCheckout"]', { timeout: 10000 }).should("exist").click({ force: true });
});