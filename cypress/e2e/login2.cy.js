describe("SauceDemo Login", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Login Test 2: shows an error message on incorrect password", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("wrong_password");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
  });
});
