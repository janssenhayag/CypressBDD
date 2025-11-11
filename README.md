# Cypress BDD Project

This project uses **Cypress** with **Cucumber (Gherkin)** for end-to-end testing.

---

## Structure
- **Feature files:** `cypress/e2e/features/`  
  - `bugs.feature`  
  - `functional.feature`
- **Step definitions:** `cypress/support/step_definitions/`  
  - `bugs.js`  
  - `functional.js`

---

##  Run Tests
```bash
npm install
npx cypress open
