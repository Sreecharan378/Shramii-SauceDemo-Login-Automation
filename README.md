# Sauce Demo Login Automation

## Project Overview

Automated testing of Sauce Demo login functionality using Playwright and JavaScript. Test data is maintained separately in a JSON file to improve maintainability and reusability.

## Application

https://www.saucedemo.com/

## Technologies Used

- JavaScript
- Playwright
- Node.js
- Chromium
- Visual Studio Code

## Project Structure

```text
Shramii-Task-6-Login-Automation/
├── tests/
│   ├── login.spec.js
│   └── test-data/
│       └── login-data.json
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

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

## Test Data Management

Login credentials and expected results are maintained in:

`tests/test-data/login-data.json`

The Playwright test scripts read test data from this JSON file.

## AI Usage Disclosure

AI assistance was used for guidance, code structuring, test-data organization, and documentation. The automation tests were executed and verified by the candidate.
