/// <reference types="cypress" />

const { email, senha } = require("../fixtures/data.json");

describe("Fluxo de Checkout", () => {
  beforeEach(() => {
    cy.setCookie("ebacStoreVersion", "v2", {
      domain: "lojaebac.ebaconline.art.br",
    });
    cy.visit("/");
    cy.login(email, senha);
  });

  it("Deve fazer login, adicionar produto ao carrinho e finalizar compra", () => {
    cy.adcProduto();
    cy.contains("Order Success").should("be.visible");
  });
});
