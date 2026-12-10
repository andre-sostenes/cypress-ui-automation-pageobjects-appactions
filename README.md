# Automação de UI com Cypress

Projeto de testes E2E da EBAC Store usando Cypress com **Page Objects** e **App Actions**, com gravação de execuções no **Cypress Cloud (Dashboard)**.

## Tecnologias
- Cypress 15
- JavaScript
- Page Object Model
- App Actions / Custom Commands
- Cypress Cloud (Dashboard)

## Funcionalidades testadas
- Cadastro de usuário (`cypress/e2e/criarConta.cy.js`) — Page Object
- Fluxo de checkout (`cypress/e2e/checkout.cy.js`) — App Actions + login

## Estrutura
```text
cypress/
  e2e/            # specs
  fixtures/       # massa de dados
  pages/          # page objects
  support/        # commands/app actions
```

## Como rodar localmente
```bash
npm install
npx cypress open
```

Modo headless:
```bash
npm run cy:run
```

## Cypress Cloud (Dashboard)

### 1. Conectar o projeto
1. Execute `npx cypress open`.
2. Vá em **Runs** > **Connect to Cypress Cloud**.
3. Crie/selecione o projeto e copie o `projectId` gerado.
4. Substitua `SEU_PROJECT_ID` em `cypress.config.js`.

### 2. Tornar o projeto público
No Cypress Cloud: **Project Settings** > **Project visibility** > **Public**.

### 3. Gravar execuções
Local (PowerShell):
```powershell
$env:CYPRESS_RECORD_KEY="<sua-record-key>"
npm run cy:run:cloud
```

No GitHub Actions, configure o secret `CYPRESS_RECORD_KEY` no repositório. O workflow `.github/workflows/cypress-cloud.yml` já grava os runs automaticamente.

### 4. Link do dashboard
Após conectar o projeto, o link público terá o formato:
`https://cloud.cypress.io/projects/<projectId>/runs`

> Substitua `<projectId>` pelo ID real do projeto.