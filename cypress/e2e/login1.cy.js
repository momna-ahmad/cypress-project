describe("SauceDemo Login", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Login Test 1: logs in with valid credentials and lands on inventory", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="title"]').should("have.text", "Products");
  });
});
