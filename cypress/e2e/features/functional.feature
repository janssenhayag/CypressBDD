Feature: Todo App Tests

Background:
    Given I am on the Todo App page

  Scenario: Create todo item 
    When I type "My new todo" in the Todo input field
    And I set today's date in the Due Date field
    And I click the "Create todo" button
    Then I should see "My new todo" in the todo list


 Scenario: Create todo when there's no content
    When I type "To delete" in the Todo input field 
    And I clear the content
    Then "Create todo" button should be disabled
    And "Content is required" should be visible

Scenario: Clear a completed todo item 
    When I create a todo with content "My new todo"
    And I mark the todo as completed
    And I click the "Clear done" button 
    Then "My todo" should be cleared from the list

Scenario: Clear all todo items 
    When I create a todo with content "First item" 
    And I create a todo with content "Second item"
    And I create a todo with content "Third item"
    And I mark all todo items as completed
    And I click the "Clear done" button 
    Then all items should be cleared from the list

  Scenario: Delete an item
    When I create a todo with content "DELETE"
    And I open the todo menu
    And I click the Delete menu item
    Then I should not see "DELETE" in the todo table

  Scenario: Archive an item
    When I create a todo with content "Archive item"
    And I open the todo menu
    And I click the Archive menu item 
    Then I should see "Archive item" in the archived list
