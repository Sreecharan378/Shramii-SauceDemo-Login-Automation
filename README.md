
# Sauce Demo Login Automation

## Project Overview
Automated testing of Sauce Demo login functionality using Playwright and JavaScript.

## Application
https://www.saucedemo.com/

## Technologies Used
- JavaScript
- Playwright
- Node.js
- Chromium
- Visual Studio Code

## Test Scenarios

| Test Case | Scenario | Expected Result |
|---|---|---|
| TC-LOGIN-01 | Standard user login | Login successful |
| TC-LOGIN-02 | Locked out user login | Login refused with correct error message |
| TC-LOGIN-03 | Wrong password login | Login refused with correct error message |

## Execution Results
- Total tests: 3
- Passed: 3
- Failed: 0

## Installation

```bash
npm install
npx playwright install chromium
```

## Run Tests

```bash
npx playwright test
```

## View HTML Report

```bash
npx playwright show-report
```

## AI Usage Disclosure
AI assistance was used for guidance, code structuring, and documentation. The automation tests were executed and verified by the candidate.
