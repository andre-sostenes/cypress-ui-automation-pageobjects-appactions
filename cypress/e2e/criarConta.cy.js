import registroPage from "../pages/registroPage";
import { faker } from "@faker-js/faker";
import randomstring from "randomstring";

describe("Fluxo de Criação de Conta", () => {
  beforeEach(() => {
    cy.setCookie("ebacStoreVersion", "v2", {
      domain: "lojaebac.ebaconline.art.br",
    });
    cy.visit("/");
  });

  it("Deve cadastrar usuário com dados dinâmicos", () => {
    const usuario = {
      primeiroNome: faker.person.firstName(),
      sobrenome: faker.person.lastName(),
      telefone: faker.phone.number(11),
      email: `user_${randomstring.generate(5)}_${Date.now()}@test.com`,
      senha: "Teste@123",
    };

    registroPage.abrirCadastro();
    registroPage.preencherForm(usuario);
    registroPage.enviarForm();
    registroPage.validarSucesso();
  });
});
