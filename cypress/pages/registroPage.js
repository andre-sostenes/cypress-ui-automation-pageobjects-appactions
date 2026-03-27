class registroPage {
  abrirCadastro() {
    cy.get('[href="/Tab/Account"]').click();
    cy.get('[data-testid="signUp"]').click();
  }

  preencherForm(usuario) {
    cy.get('[data-testid="firstName"]').type(usuario.primeiroNome);
    cy.get('[data-testid="lastName"]').type(usuario.sobrenome);
    cy.get('[data-testid="phone"]').type(usuario.telefone);
    cy.get('[data-testid="email"]:visible').type(usuario.email);
    cy.get(':nth-child(8) > .css-175oi2r > [data-testid="password"]').type(
      usuario.senha,
    );
    cy.get('[data-testid="repassword"]').type(usuario.senha);
  }

  enviarForm() {
    cy.get('[data-testid="create"]').click();
  }

  validarSucesso() {
    cy.get('[href="/Tab/Account"]').click();
    cy.get('[data-testid="CustomerName"]').should("be.visible");
  }
}

export default new registroPage();
