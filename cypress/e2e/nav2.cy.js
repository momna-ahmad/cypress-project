describe("SauceDemo Navigation", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce");
    cy.get('[data-test="login-button"]').click();
  });

  it("Navigation Test 2: visits two pages in sequence and checks headings", () => {
    // Page 1: Products (already here after login)
    cy.url().should("include", "/inventory.html");
    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Products");

    // Page 2: Cart (navigate via UI link, not cy.visit)
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should("include", "/cart.html");
    cy.get('[data-test="title"]')
      .should("be.visible")
      .and("have.text", "Your Cart");
  });
});
