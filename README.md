# Playwright QA Automation Suite

An automated end-to-end UI and REST API testing
framework built using Playwright and TypeScript.

## Project Overview

This project demonstrates software quality engineering
through browser automation, API validation, positive
and negative testing, reusable page objects, parallel
execution, automated reporting, and CI/CD integration.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- GitHub Actions
- HTML and JUnit Reports
- Chromium

## Test Execution Results

| Category | Total | Passed | Failed |
|----------|-------|--------|--------|
| UI Tests | 6 | 6 | 0 |
| API Tests | 6 | 6 | 0 |
| Total | 12 | 12 | 0 |

- Local execution pass rate: 100%
- Local execution time: 7 seconds
- Parallel workers: 2

## Test Coverage

### UI Automation - SauceDemo

- TC01: Successful login
- TC02: Invalid credentials
- TC03: Locked user account
- TC04: Empty credentials
- TC05: Add product to cart
- TC06: Remove product from cart

### REST API Automation - JSONPlaceholder

- TC07: GET all resources
- TC08: GET resource by ID
- TC09: POST create resource
- TC10: PUT update resource
- TC11: DELETE resource
- TC12: GET non-existent resource

API tests validate HTTP status codes, response fields,
data types, and expected response values.

JSONPlaceholder simulates write operations without
permanently modifying database records.

## Project Structure

```text
Playwright-QA-Automation-Suite/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
├── test-data/
│   └── users.ts
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   └── shopping.spec.ts
│   └── api/
│       └── api.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Framework Architecture

```mermaid
flowchart TD
    A[GitHub Actions] --> B[Playwright Test Runner]
    B --> C[UI Automation]
    B --> D[API Automation]
    C --> E[Page Object Model]
    E --> F[SauceDemo]
    D --> G[JSONPlaceholder API]
    C --> H[Test Reports]
    D --> H
    H --> I[HTML and JUnit Reports]
```

## Installation

```bash
npm ci
npx playwright install chromium
```

## Execute Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests/ui
```

Run API tests:

```bash
npx playwright test tests/api
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

## Test Reporting

Generate and view the HTML report:

```bash
npx playwright show-report
```

The framework supports:

- HTML reports
- JUnit XML reports
- Failure screenshots
- Failure video recordings
- Playwright traces

## CI/CD Integration

GitHub Actions is configured to execute the automation
suite on pushes, pull requests, and manual triggers.

Test reports and execution artifacts are uploaded
after each workflow execution.

## Key Engineering Practices

- Reusable Page Object Model
- Separation of test data and test logic
- Independent test execution
- Parallel execution
- Positive and negative test coverage
- Automated failure diagnostics
- REST API response validation
- Continuous integration

## Future Enhancements

- JWT authentication testing
- Role-based access control testing
- Multi-tenant isolation testing
- Database validation
- Cross-browser testing
- Performance testing

## Author

Aryan Raj
B.Tech Computer Science and Engineering
Lovely Professional University