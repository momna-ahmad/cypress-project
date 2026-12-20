Cypress End-to-End Tests
Prerequisites
Node.js & npm

Setup
PowerShell
cd "cypress project"
npm install
Running Tests
Open the interactive runner:

PowerShell
npx cypress open
Run all specs headlessly:

PowerShell
npx cypress run
Run a single spec:

PowerShell
npx cypress run --spec cypress/e2e/herokuapp.cy.js
