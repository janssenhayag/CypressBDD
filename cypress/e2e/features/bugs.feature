Feature: Todo List Bugs
  Background:
    Given I am on the Todo App page

  Scenario: Limit the Todo field to 100 characters
    When I type more than 100 characters in the Todo input field
    Then the Todo field should contain only 100 characters

  Scenario: Disable Create todo button if no Due Date is selected
    When I type "Todo without due date" in the Todo input field
    And I clear the Due Date field
    Then "Create todo" button should be disabled

  Scenario: Don’t allow selecting a past date 
    When I type "Todo with past date" in the Todo input field
    And I select a past date in the Due Date field
    Then "Create todo" button should be disabled

  Scenario: Move archived item from Todo list to Archived list
    When I create a todo with content "Archive left in Todo list"
    And I open the todo menu
    And I click the Archive menu item
    Then I should see "Archive left in Todo list" in the archived list
    And I should not see "Archive left in Todo list" in the Todo list
