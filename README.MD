# Cypress E2E Automation Project

This project contains Cypress end-to-end tests for:

- [SauceDemo](https://www.saucedemo.com/)
- [The Internet](https://the-internet.herokuapp.com/)

## Prerequisites

- [Node.js](https://nodejs.org/)
- npm

## Installation

Install the project dependencies:

```powershell
npm install
```

## Running the Tests

### Open the Cypress test runner

```powershell
npx cypress open
```

### Run every spec in headless mode

```powershell
npx cypress run
```

### Run Task 1 specs

```powershell
npx cypress run --spec "cypress/e2e/task1/*.cy.js"
```

### Run Task 2 specs

```powershell
npx cypress run --spec "cypress/e2e/task2/*.cy.js"
```

## Task 1: Core E2E Flows and Bonus Practice

The Task 1 specs cover login, navigation, forms, assertions, and bonus interactions.

### Login

The files [login1.cy.js](cypress/e2e/task1/login1.cy.js) and [login2.cy.js](cypress/e2e/task1/login2.cy.js) verify:

- Valid credentials redirect to `/inventory.html` and display the **Products** heading.
- Invalid credentials display and verify the login error banner.

### Navigation

The files [nav1.cy.js](cypress/e2e/task1/nav1.cy.js) and [nav2.cy.js](cypress/e2e/task1/nav2.cy.js) verify menu links and sequential page navigation through the application.

SauceDemo is a client-side application. Navigation should use UI clicks after login rather than directly visiting routes such as `/cart.html`.

### Checkout Form

The [form1.cy.js](cypress/e2e/task1/form1.cy.js) spec fills and submits the checkout form with:

- First name
- Last name
- Postal code

It verifies that the application advances to the **Checkout: Overview** page.

### Bonus Practice

The [bonus_tasks.cy.js](cypress/e2e/task1/bonus_tasks.cy.js) and [herokuapp.cy.js](cypress/e2e/task1/herokuapp.cy.js) specs cover text-based element lookup and Herokuapp interactions with `cy.contains()`.

Additional practice areas include:

- Visibility checks
- Dropdown sorting
- Logout behavior
- Screenshots with `cy.screenshot()`
- Text matching and navigation

## Task 2: Assertions, Aliases, and Custom Commands

The Task 2 specs focus on reusable Cypress patterns and verification techniques.

### Assertion Practice

The [assertion_practice.cy.js](cypress/e2e/task2/assertion_practice.cy.js) spec demonstrates:

- `should("be.visible")`
- `should("have.text", "Products")`
- `should("have.attr", "placeholder", "Username")`

### Negative Assertion

The [negative_assertion.cy.js](cypress/e2e/task2/negative_assertion.cy.js) spec uses `should("not.exist")` to verify that the cart badge is absent before an item is added.

### Alias Practice

The [alias_practice.cy.js](cypress/e2e/task2/alias_practice.cy.js) spec stores the backpack add button as `@backpackAddBtn` and reuses the alias during the test.

### Custom Command

The [commands.js](cypress/support/commands.js) support file defines `cy.login(username, password)`.

It includes these default SauceDemo credentials:

```javascript
username = "standard_user";
password = "secret_sauce";
```

### Automatic Setup

The [e2e.js](cypress/support/e2e.js) support file visits `/` before each Task 2 spec.

## Project Structure

```text
cypress/
  e2e/
    task1/
    task2/
  fixtures/
  screenshots/
  support/
cypress.config.js
package.json
README.MD
```
