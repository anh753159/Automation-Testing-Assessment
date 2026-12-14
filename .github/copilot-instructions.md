# Automation Testing Assessment workspace instructions

## Technology and scope

- Use WebdriverIO, TypeScript, Node.js, Mocha, npm and Allure.
- Target application: https://demoqa.com/automation-practice-form.
- Keep implementation compatible with strict TypeScript and Node.js 24.
- Do not commit credentials or environment-specific secrets. Use `.env` and `.env.example`.

## Architecture

- `src/pages/` contains Page Objects and locators for application pages.
- `src/components/` contains reusable UI components such as Modal.
- `src/core/base/BasePage.ts` contains reusable navigation and browser/element interactions.
- `src/utils/wait/WaitUtil.ts` is the shared synchronization layer.
- `src/config/` contains environment, URL, browser, retry, parallel, timeout and credential configuration.
- `src/data/` contains test data JSON and typed factories.
- `src/types/` contains shared TypeScript interfaces.
- `tests/ui/practice-form/` contains feature specifications.
- `artifacts/` contains screenshots and Allure raw/HTML reports.

## Coding conventions

- Follow Page Object Model principles.
- Keep locators inside locators files or Page Object locator objects, not specs.
- Keep assertions in specs or verification functions; Page Objects should not be assertion libraries.
- Keep verification functions in `src/pages/practice-form/practice-form.verify.ts`.
- Use XPath consistently for Practice Form locators unless the application control requires another selector.
- Prefer `WaitUtil` and WebdriverIO built-in waits over fixed sleeps or `browser.pause()`.
- Do not duplicate wait logic in `BasePage`, Page Objects or Components.
- Use typed interfaces and avoid `any`.
- Use immutable copies for test data; never mutate shared JSON data.
- Use stable parallel data indexes for the existing happy and unhappy cases.

## Test behavior

- Happy flow: fill all required and relevant fields, submit, and verify the success modal and table values against test data.
- Unhappy flow: leave mobile number empty, submit, and verify `:invalid`, empty value, red validation state and no success modal.
- Date of Birth must use direct date-picker selection, not string input alone.
- State and City React-Select controls require keyboard or DOM-safe interaction when normal click is intercepted.
- Do not silently suppress element interaction or verification failures.

## Logging and reporting

- Use `TestLogger.step()` for named test actions and verification sections.
- Use `TestLogger.verification()` for expected/actual comparison logs.
- Use Allure steps for terminal and report visibility.
- Attach screenshots to Allure on test failure.
- Keep raw results in `artifacts/allure-results/` and HTML reports in `artifacts/allure-report/`.

## Configuration

- Read runtime values from `.env` through the central environment loaders.
- `.env` is local and must not be committed.
- Update `.env.example` when adding a new environment variable.
- Do not hardcode credentials or environment URLs in specs/Page Objects.
- Keep timeout, retry and parallel values centralized.

## Before finishing a change

- Run `npm run typecheck`.
- Run the affected spec independently.
- Run `npm run test:smoke` for the combined happy/unhappy flow when both cases are affected.
- Run `npm run report` after tests if Allure HTML needs to be refreshed.
- Do not report success unless the command was executed and passed.
