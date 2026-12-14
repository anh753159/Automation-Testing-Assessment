export type EnvironmentName = 'local' | 'dev' | 'staging' | 'ci';

export interface TimeoutConfig {
  readonly element: number;
  readonly longElement: number;
  readonly pageLoad: number;
  readonly script: number;
  readonly apiRequest: number;
  readonly testExecution: number;
  readonly webDriverConnection: number;
}

const timeoutProfiles: Readonly<Record<EnvironmentName, TimeoutConfig>> = {
  local: {
    element: 10_000,
    longElement: 30_000,
    pageLoad: 60_000,
    script: 30_000,
    apiRequest: 30_000,
    testExecution: 60_000,
    webDriverConnection: 120_000
  },
  dev: {
    element: 15_000,
    longElement: 45_000,
    pageLoad: 90_000,
    script: 45_000,
    apiRequest: 45_000,
    testExecution: 90_000,
    webDriverConnection: 180_000
  },
  staging: {
    element: 15_000,
    longElement: 45_000,
    pageLoad: 90_000,
    script: 45_000,
    apiRequest: 45_000,
    testExecution: 90_000,
    webDriverConnection: 180_000
  },
  ci: {
    element: 15_000,
    longElement: 45_000,
    pageLoad: 90_000,
    script: 45_000,
    apiRequest: 45_000,
    testExecution: 90_000,
    webDriverConnection: 180_000
  }
};

interface TimeoutOverrides {
  readonly ELEMENT_WAIT_TIMEOUT?: string;
  readonly LONG_ELEMENT_WAIT_TIMEOUT?: string;
  readonly PAGE_LOAD_TIMEOUT?: string;
  readonly SCRIPT_TIMEOUT?: string;
  readonly API_REQUEST_TIMEOUT?: string;
  readonly TEST_EXECUTION_TIMEOUT?: string;
  readonly WEBDRIVER_CONNECTION_TIMEOUT?: string;
}

function parsePositiveInteger(name: string, value: string | undefined, fallback: number): number {
  if (!value) return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer number of milliseconds.`);
  }

  return parsed;
}

export function loadTimeoutConfig(
  environmentName: EnvironmentName,
  overrides: TimeoutOverrides = process.env
): TimeoutConfig {
  const profile = timeoutProfiles[environmentName];

  return {
    element: parsePositiveInteger('ELEMENT_WAIT_TIMEOUT', overrides.ELEMENT_WAIT_TIMEOUT, profile.element),
    longElement: parsePositiveInteger('LONG_ELEMENT_WAIT_TIMEOUT', overrides.LONG_ELEMENT_WAIT_TIMEOUT, profile.longElement),
    pageLoad: parsePositiveInteger('PAGE_LOAD_TIMEOUT', overrides.PAGE_LOAD_TIMEOUT, profile.pageLoad),
    script: parsePositiveInteger('SCRIPT_TIMEOUT', overrides.SCRIPT_TIMEOUT, profile.script),
    apiRequest: parsePositiveInteger('API_REQUEST_TIMEOUT', overrides.API_REQUEST_TIMEOUT, profile.apiRequest),
    testExecution: parsePositiveInteger('TEST_EXECUTION_TIMEOUT', overrides.TEST_EXECUTION_TIMEOUT, profile.testExecution),
    webDriverConnection: parsePositiveInteger(
      'WEBDRIVER_CONNECTION_TIMEOUT',
      overrides.WEBDRIVER_CONNECTION_TIMEOUT,
      profile.webDriverConnection
    )
  };
}
