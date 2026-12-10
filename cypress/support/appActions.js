Cypress.Commands.add("login", (email, senha) => {
  cy.contains("Profile").click();
  cy.get('[data-testid="email"]').type(email);
  cy.get('[data-testid="password"]').type(senha);
  cy.get('[data-testid="btnLogin"]').click();
});

Cypress.Commands.add("adcProduto", () => {
  cy.get('[href="/Tab/Browse"]').filter(":visible").first().click();
  cy.get('[data-testid="productDetails"]', { timeout: 10000 }).first().click();
  cy.get('[data-testid="addToCart"]').click();
  cy.get('[data-testid="selectAddressOrContinueToPayment"]').click();
  cy.get('[data-testid="completeCheckout"]').click();
});
