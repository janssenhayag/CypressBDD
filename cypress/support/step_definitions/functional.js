const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");

const today = new Date().toISOString().split("T")[0];
// Background
Given("I am on the Todo App page", () => {
  cy.visit("/");
});

// Create todo item
When('I type {string} in the Todo input field', (text) => {
  cy.get('input[placeholder="Todo content"]').clear().type(text);
});

When("I set today's date in the Due Date field", () => {
  cy.get('input[type="date"]').clear().type(today);
});

When('I click the {string} button', (buttonText) => {
  cy.contains(buttonText).click();
});

Then('I should see {string} in the todo list', (text) => {
  cy.get("td[class*='content']:nth-of-type(2)").contains(text).should("exist");
});

// Clear Todo content
When("I clear the content", () => {
  cy.get('input[placeholder="Todo content"]').clear()
});

Then("{string} should be visible", (text) => {
  cy.contains(text).should('be.visible')
});

Then("{string} button should be disabled ", (button) => {
  cy.contains(button).should('be.disabled')
});

// Clear all todo items
When("I mark all todo items as completed", () => {
  cy.get('input[type="checkbox"]').then(($checkboxes) => {
    const count = $checkboxes.length;

    for (let i = 0; i < count; i++) {
      cy.get('input[type="checkbox"]')
        .eq(i)
        .check({ force: true });
    }
  });
});

Then("all items should be cleared from the list", () => {
  cy.get("td[class*='content']:nth-of-type(2)").should("not.exist");
});

// Clear a completed todo item
When('I create a todo with content {string}', (text) => {
  cy.get('input[placeholder="Todo content"]').type(text);
  cy.get('input[type="date"]').clear().type(today);
  cy.contains("Create todo").click();
});

When('I mark the todo as completed', () => {
  cy.get('input[type="checkbox"]').click();
});

Then('{string} should be cleared from the list', (text) => {
  cy.get("td[class*='content']:nth-of-type(2)").contains(text).should("not.exist");
});

// Delete an item
When('I open the todo menu', () => {
  cy.get('button[class*="menu-trigger"]').first().click();
});

When('I click the Delete menu item', () => {
  cy.get('button[class*="menu-item"]:nth-of-type(2)').click();
});

Then('I should not see {string} in the todo table', (text) => {
  cy.contains('h3 + table td', text).should('not.exist');
});

// Archive an item
When('I click the Archive menu item', () => {
  cy.get('button[class*="menu-item"]').first().click();
});

Then('I should see {string} in the archived list', (text) => {
  cy.contains('h3 + table td', text).should('exist');
});
