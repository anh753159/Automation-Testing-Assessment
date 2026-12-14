# Automation Testing Assessment

Language: [English](README.md) | [Tiếng Việt](README.vi.md)

Enterprise-style WebdriverIO UI automation framework for the DemoQA Practice Form.

Application under test:

```text
https://demoqa.com/automation-practice-form
```

## Overview

The project uses:

- WebdriverIO
- TypeScript
- Node.js
- Mocha
- npm
- Allure
- dotenv
- Zod
- Chrome

The framework separates browser infrastructure, Page Objects, reusable components, test data, verification, logging and reporting.

## Prerequisites

- Node.js 24.22.1 or a compatible Node.js 24 release
- npm
- Google Chrome
- Windows PowerShell or another supported terminal

## Installation

```powershell
npm install
Copy-Item .env.example .env
```

Do not commit `.env`. It may contain credentials or environment-specific values.

## Project structure

```text
AutomationTestingAssessment/
├── .github/
│   └── copilot-instructions.md
├── artifacts/
│   ├── screenshots/
│   ├── allure-results/
│   └── allure-report/
├── assets/
│   └── student-picture.txt
├── src/
│   ├── components/
│   │   └── modal/
│   │       ├── modal.component.ts
│   │       └── modal.locators.ts
│   ├── config/
│   │   ├── base-url/
│   │   ├── env/
│   │   ├── parallel/
│   │   ├── retry/
│   │   └── timeout/
│   ├── constants/
│   │   └── routes.ts
│   ├── core/
│   │   ├── base/
│   │   │   └── BasePage.ts
│   │   └── logger/
│   │       └── test.logger.ts
│   ├── data/
│   │   ├── practice-form/
│   │   │   └── data.json
│   │   └── practice-form.data.ts
│   ├── pages/
│   │   └── practice-form/
│   │       ├── practice-form.locators.ts
│   │       ├── practice-form.page.ts
│   │       └── practice-form.verify.ts
│   ├── types/
│   │   └── practice-form.types.ts
│   └── utils/
│       ├── data/
│       │   └── parallel-data.util.ts
│       ├── wait/
│       │   └── wait.util.ts
│       └── locator.util.ts
├── tests/
│   └── ui/
│       └── practice-form/
│           ├── happy-flow.spec.ts
│           └── unhappy-flow.spec.ts
├── wdio.conf.ts
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
├── package.json
├── .env.example
└── README.md
```

## Source responsibilities

### `wdio.conf.ts`

Main WebdriverIO runner configuration.

It defines:

- Test spec location.
- Smoke suite.
- Browser capabilities.
- Parallel worker count.
- Connection/spec retry.
- Test and WebDriver timeout.
- Spec and Allure reporters.
- Browser session timeout.
- Failure screenshots and Allure screenshot attachments.

### `src/config/`

Centralized runtime configuration.

- `base-url/base-url.config.ts`: validates and normalizes `BASE_URL`.
- `env/environment.ts`: aggregates environment configuration.
- `parallel/parallel.config.ts`: parses `MAX_INSTANCES`.
- `retry/retry.config.ts`: parses WebDriver and spec retry values.
- `timeout/timeout.config.ts`: defines environment timeout profiles and environment overrides.

### `src/core/base/BasePage.ts`

Reusable base class for Page Objects.

Provides:

- `open()` and navigation methods.
- `refresh()` and browser back navigation.
- `click()`.
- `setValue()`.
- `getText()`.
- `getAttribute()`.
- `isDisplayed()`.

`BasePage` has no DemoQA-specific locators or business workflows.

### `src/core/logger/test.logger.ts`

Central console and Allure logging.

It creates:

- `[STEP]` named test steps.
- `[ACTION]` user actions.
- `[VERIFY]` expected/actual comparison logs.
- Allure step and attachment integration.

### `src/utils/wait/wait.util.ts`

Central explicit wait utility.

Supports:

- Element displayed.
- Element clickable.
- Element disappeared.
- URL changed.
- Text appeared.
- Page loaded.

No fixed `browser.pause()` is used. Wait timeout comes from central timeout configuration.

### `src/pages/practice-form/practice-form.locators.ts`

Contains all DemoQA Practice Form XPath locators.

Examples:

- `#firstName`, `#lastName`, `#userEmail` equivalent XPath.
- Gender and hobby inputs.
- Date picker controls.
- State and City react-select controls.
- Submit button.

Locators should not be placed in specs.

### `src/pages/practice-form/practice-form.page.ts`

Page Object for the Practice Form.

Responsibility:

- Open the Practice Form page.
- Fill form fields.
- Select gender and hobbies.
- Select date of birth.
- Upload test picture.
- Select State and City.
- Submit the form.
- Get mobile validation state.
- Expose success modal behavior through component/Page methods.

It does not contain assertions. UI interactions may be grouped into business-oriented methods such as `fillForm()` and `submit()`.

### `src/pages/practice-form/practice-form.verify.ts`

Contains verification functions for:

- Missing mobile number validation.
- Success modal title.
- Submitted success table values.
- Expected/actual logs.

Assertions belong here or in specs. Page Objects remain interaction-focused.

### `src/components/modal/`

Reusable modal component.

- `modal.locators.ts`: modal title, close button and table value locators.
- `modal.component.ts`: read modal title/table values and close modal.

It represents a reusable UI component, not a full page.

### `src/types/practice-form.types.ts`

Defines the `PracticeFormData` interface.

This gives strict typing for:

- Names and email.
- Gender and mobile.
- Date of birth.
- Subjects and hobbies.
- Picture path.
- Address.
- State and city.

### `src/data/practice-form/data.json`

Contains a pool of valid Practice Form records.

Records are separated from test implementation and can be expanded without changing spec logic.

### `src/data/practice-form.data.ts`

Validates JSON data with Zod and creates fresh test data objects.

Functions:

- `getValidPracticeFormDataCount()`.
- `createValidPracticeFormData(index?)`.
- `createPracticeFormDataWithoutMobile(index?)`.

Fresh objects prevent parallel tests from mutating shared data.

### `src/utils/data/parallel-data.util.ts`

Selects a data record safely for parallel execution.

Selection priority:

1. Explicit numeric index.
2. Worker/capability identifier.
3. Stable spec-title hash.
4. Random fallback.

Happy and unhappy specs should use different explicit record indexes:

```ts
createValidPracticeFormData(0);
createPracticeFormDataWithoutMobile(1);
```

## Test specifications

### Happy flow

File:

```text
tests/ui/practice-form/happy-flow.spec.ts
```

Flow:

1. Load environment and test data.
2. Open Practice Form.
3. Fill all fields.
4. Submit form.
5. Verify modal title.
6. Verify every success table value against test data.

### Unhappy flow

File:

```text
tests/ui/practice-form/unhappy-flow.spec.ts
```

Flow:

1. Load environment and data with mobile empty.
2. Fill all other fields.
3. Submit form.
4. Verify mobile input is invalid.
5. Verify mobile input is empty.
6. Verify red/invalid border state.
7. Verify success modal is not displayed.

## Environment configuration

Create local settings:

```powershell
Copy-Item .env.example .env
```

Important values:

- `APP_ENV`: local, dev, staging or ci.
- `BASE_URL`: application origin.
- `HEADLESS`: true or false.
- `MAX_INSTANCES`: parallel worker count.
- `CONNECTION_RETRY_COUNT`: WebDriver connection retry count.
- `SPEC_FILE_RETRIES`: retry count for a spec file.
- `SPEC_FILE_RETRIES_DELAY`: delay between spec retries.
- `TEST_USERNAME` / `TEST_PASSWORD`: optional credentials; configure together.

Timeout variables:

- `ELEMENT_WAIT_TIMEOUT`
- `LONG_ELEMENT_WAIT_TIMEOUT`
- `PAGE_LOAD_TIMEOUT`
- `SCRIPT_TIMEOUT`
- `API_REQUEST_TIMEOUT`
- `TEST_EXECUTION_TIMEOUT`
- `WEBDRIVER_CONNECTION_TIMEOUT`

Timeout values in `.env` override environment profiles in `timeout.config.ts`.

## Parallel execution

Set the number of workers:

```text
MAX_INSTANCES=2
```

For parallel tests, use unique data indexes:

```ts
createValidPracticeFormData(0);
createPracticeFormDataWithoutMobile(1);
```

Do not let parallel tests mutate or reuse the same object instance. JSON factories return fresh objects and arrays.

## Retry mechanism

Configure:

```text
CONNECTION_RETRY_COUNT=3
SPEC_FILE_RETRIES=1
SPEC_FILE_RETRIES_DELAY=1
```

- `CONNECTION_RETRY_COUNT` retries WebDriver connection/session setup.
- `SPEC_FILE_RETRIES` retries the complete spec file after failure.
- `SPEC_FILE_RETRIES_DELAY` delays each spec retry.
- Retried specs are deferred to the end of the queue.

## Commands

### Compile

```powershell
npm run typecheck
```

### Run all tests

```powershell
npm test
```

### Run smoke suite

```powershell
npm run test:smoke
```

### Run one spec

```powershell
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts
npm test -- --spec ./tests/ui/practice-form/unhappy-flow.spec.ts
```

### Run one test name

```powershell
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts --mochaOpts.grep "should submit successfully"
```

### Format and lint

```powershell
npm run format
npm run lint
```

## Allure reporting

### Generate report

```powershell
npm run report
```

### Open report

```powershell
npm run report:open
```

### Run smoke suite and generate report

```powershell
npm run test:smoke:report
```

### Run complete suite and generate report

```powershell
npm run test:report
```

Artifacts:

- Raw Allure results: `artifacts/allure-results/`
- HTML report: `artifacts/allure-report/index.html`
- Failure screenshots: `artifacts/screenshots/`

Failed tests attach screenshot files to Allure results.

## Failure artifacts

The `afterTest` hook:

- Detects failed tests.
- Creates the screenshots folder if needed.
- Saves a timestamped PNG.
- Adds the PNG to Allure as an attachment.

## Logging

`TestLogger` provides:

- Named Allure steps.
- `[STEP]` terminal action lines.
- `[ACTION]` fill/action lines.
- `[VERIFY] expected/actual` verification lines.

Example:

```text
[VERIFY] Student Email | expected=john.doe@example.com | actual=john.doe@example.com
```

## Adding a new Page

1. Create `src/pages/<feature>/`.
2. Add `<feature>.locators.ts`.
3. Add `<feature>.page.ts` extending `BasePage`.
4. Add typed data under `src/data/<feature>/`.
5. Add verification functions under `<feature>.verify.ts`.
6. Add happy/unhappy specs under `tests/ui/<feature>/`.
7. Update WDIO smoke suite if required.

## Adding a new component

1. Create `src/components/<component>/`.
2. Add `<component>.locators.ts`.
3. Add `<component>.component.ts`.
4. Keep interaction reusable and feature-neutral.
5. Keep assertions out of the component.

## Adding test data

1. Add records to `src/data/practice-form/data.json`.
2. Zod schema validates structure and values.
3. Factory creates independent copies.
4. Assign a unique explicit index to parallel specs.

## Validation checklist

Before submitting or committing a change:

```powershell
npm run typecheck
npm run lint
npm test -- --spec ./tests/ui/practice-form/happy-flow.spec.ts
npm test -- --spec ./tests/ui/practice-form/unhappy-flow.spec.ts
npm run report
```

If both flows are affected, also run:

```powershell
npm run test:smoke
```
