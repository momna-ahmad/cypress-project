describe("Task 2 - Assertions, Aliases & Custom Commands (SauceDemo)", () => {
  beforeEach(() => {
    // Runs before every test in this file so we don't repeat cy.visit()
    cy.visit("/");
  });

  it("Assertion 1 (be.visible): login button is visible on the login page", () => {
    cy.get('[data-test="login-button"]').should("be.visible");
  });

  it("Assertion 2 (have.text): page title says Products after login", () => {
    cy.login();
    cy.get('[data-test="title"]').should("have.text", "Products");
  });

  it("Assertion 3 (have.attr): username input has expected placeholder attribute", () => {
    cy.get('[data-test="username"]').should(
      "have.attr",
      "placeholder",
      "Username",
    );
  });
});
