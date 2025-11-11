const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor");


// Limit the Todo field to 100 characters
When('I type more than 100 characters in the Todo input field', () => {
  const text = "A".repeat(110);
  cy.get('input[placeholder="Todo content"]').type(text);
});

Then('the Todo field should contain only 100 characters', () => {
  cy.get('input[placeholder="Todo content"]').invoke("val").should("have.length", 100);
});

// Disable Create todo button if no Due Date is selected
When('I clear the Due Date field', () => {
  cy.get('input[type="date"]').clear();
});

// Don’t allow selecting a past date
When('I select a past date in the Due Date field', () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const dateStr = yesterday.toISOString().split("T")[0];
  cy.get('input[type="date"]').type(dateStr);
});

// Move archived item from Todo list to Archived list
Then('I should not see {string} in the Todo list', (text) => {
  cy.get("td[class*='content']:nth-of-type(2)").contains(text).should("not.exist");
});
