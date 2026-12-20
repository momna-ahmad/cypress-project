describe("The Internet (Herokuapp) - cy.contains() Bonus Tests", () => {
  beforeEach(() => {
    cy.visit("https://the-internet.herokuapp.com/");
  });

  it("checks the homepage heading and links using cy.contains()", () => {
    cy.contains("h1", "Welcome to the-internet").should("be.visible");
    cy.contains("a", "Checkboxes").should("be.visible");
    cy.contains("a", "Dropdown").should("be.visible");
  });

  it("navigates to a page by clicking text content with cy.contains()", () => {
    cy.contains("a", "Form Authentication").click();

    cy.url().should("include", "/login");
    cy.contains("h2", "Login Page").should("be.visible");
    cy.contains("button", "Login").should("be.visible");
  });

  it("interacts with a page reached via cy.contains() text matching", () => {
    cy.contains("a", "Add/Remove Elements").click();

    cy.url().should("include", "/add_remove_elements/");
    cy.contains("button", "Add Element").click();
    cy.contains("button", "Delete").should("be.visible").click();
    cy.contains("button", "Delete").should("not.exist");
  });
});
