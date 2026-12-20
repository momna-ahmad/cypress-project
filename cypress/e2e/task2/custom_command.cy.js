describe("Task 2 - Assertions, Aliases & Custom Commands (SauceDemo)", () => {
  beforeEach(() => {
    // Runs before every test in this file so we don't repeat cy.visit()
    cy.visit("/");
  });

  // --- Custom Command Practice (negative login variation) ---

  it("Custom Command: rejects invalid password using cy.login()", () => {
    cy.login("standard_user", "wrong_password");
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username and password do not match");
  });
});
