describe("Task 2 - Assertions, Aliases & Custom Commands (SauceDemo)", () => {
  beforeEach(() => {
    // Runs before every test in this file so we don't repeat cy.visit()
    cy.visit("/");
  });

  // --- Negative Assertion ---

  it("Negative Assertion: cart badge does not exist before adding items", () => {
    cy.login();
    cy.get('[data-test="shopping-cart-badge"]').should("not.exist");
  });
});
