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
  cy.get('[href="/Tab/Browse"]', { timeout: 10000 }).first().click({ force: true });
  cy.get('[data-testid="productDetails"]', { timeout: 10000 }).filter(":visible").first().click();
  cy.get('[data-testid="addToCart"]', { timeout: 10000 }).filter(":visible").first().click();
  cy.get('[data-testid="selectAddressOrContinueToPayment"]', { timeout: 10000 }).click();
  cy.get('[data-testid="completeCheckout"]', { timeout: 10000 }).click();
});