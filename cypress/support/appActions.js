Cypress.Commands.add("login", (email, senha) => {
  cy.contains("Profile").click();
  cy.get('[data-testid="email"]').type(email);
  cy.get('[data-testid="password"]').type(senha);
  cy.get('[data-testid="btnLogin"]').click();
});

Cypress.Commands.add("adcProduto", () => {
  cy.visit("/Tab/Browse");
  cy.get('[data-testid="productDetails"]', { timeout: 10000 }).filter(":visible").first().click();
  cy.get('[data-testid="addToCart"]').filter(":visible").first().click();
  cy.get('[data-testid="selectAddressOrContinueToPayment"]', { timeout: 10000 }).click();
  cy.get('[data-testid="completeCheckout"]').click();
});