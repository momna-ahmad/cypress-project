describe("Task 2 - Assertions, Aliases & Custom Commands (SauceDemo)", () => {
  beforeEach(() => {
    // Runs before every test in this file so we don't repeat cy.visit()
    cy.visit("/");
  });

  // --- Alias Practice ---

  it("Alias Practice: saves the backpack add button as an alias and reuses it", () => {
    cy.login();

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').as(
      "backpackAddBtn",
    );
    cy.get("@backpackAddBtn").should("be.visible").click();

    // After clicking, the cart badge appears with 1
    cy.get('[data-test="shopping-cart-badge"]').should("have.text", "1");

    // Re-check that the old Add button alias no longer exists
    cy.get("@backpackAddBtn").should("not.exist");
  });
});
