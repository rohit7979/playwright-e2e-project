# Playwright E2E Automation Framework

This project contains a complete End-to-End Automation Testing framework using Javascript, Playwright, and the Page Object Model (POM) design pattern. The demo website used for testing is the robust eCommerce platform demo: [Magento Luma](https://magento.softwaretestingboard.com/).

## Tech Stack
* **Playwright** - Core test automation framework.
* **JavaScript (Node.js)** - Programming language.
* **Page Object Model (POM)** - Design pattern to separate page elements from tests logic seamlessly.
* **Playwright HTML Reporter** - For visually representing test execution.

## Project Structure
```text
playwright-e2e-project/
├── pages/                  # Page Object classes for specific pages and locators
│   ├── DashboardPage.js
│   ├── LoginPage.js
│   └── SignupPage.js
├── tests/                  # Test specification/execution files
│   └── auth.spec.js
├── utils/                  # Reusable utilities, logic, and fixed test data
│   └── testData.js
├── bug-reports/            # Example documented bugs found during manual/automation testing
│   └── bugs.md
├── package.json            # Node.js project configuration and Playwright dependency
├── playwright.config.js    # Playwright configuration, reporters, standard timeout & browser options
└── README.md               # Main instructions file
```

## Features Tested
1. **Signup functionality:** Validation for both new user registration and existing user duplication gracefully.
2. **Login functionality:** Tests cover valid credentials, invalid credentials, and empty credential inputs.
3. **Dashboard functionality:** Ensures correct redirections and UI element visibility upon authentication into 'My Account'.
4. **Logout functionality:** Ensures active sessions are successfully correctly terminated.

## How to Install and Run Tests

1. **Install Node.js:** (v14 or above)
2. **Install Dependencies:**
   Navigate to the project root (`playwright-e2e-project`) and run:
   ```bash
   npm install
   ```
3. **Install Playwright Browsers:**
   ```bash
   npx playwright install
   ```

## Test Execution Commands

Run tests in headless mode (preferred for CI/CD):
```bash
npm run test
```

Run tests with UI mode (highly recommended for visual debugging):
```bash
npm run test:ui
```

Run tests in headed mode (open browsers visibly during run directly):
```bash
npm run test:headed
```

**Generate and View the Graphical HTML Report:**
```bash
npm run report
```

### Configuration Callouts (Playwright config features in `playwright.config.js`)
- **Screenshot on failure:** Enabled (`screenshot: 'only-on-failure'`), this configuration ensures you capture visual evidence automatically whenever any test assertion fails.
- **Trace recording:** Traces are configured to be recorded on first retry (`trace: 'on-first-retry'`) to save disk space but still supply rich debugging details when flakiness appears.
