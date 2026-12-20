// cypress/support/e2e.js
import "./commands";

beforeEach(() => {
  const spec = Cypress.spec.relative.replace(/\\/g, "/");
  if (spec.includes("task2/")) {
    cy.visit("/");
  }
});
