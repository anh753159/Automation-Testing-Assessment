export interface RetryConfig {
  readonly connectionCount: number;
  readonly specFileRetries: number;
  readonly specFileRetriesDelay: number;
}

function parseNonNegativeInteger(
  name: string,
  value: string | undefined,
  fallback: number
): number {
  if (!value) return fallback;

  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`${name} must be a non-negative integer.`);
  }

  return parsed;
}

export function loadRetryConfig(environment: NodeJS.ProcessEnv = process.env): RetryConfig {
  return {
    connectionCount: parseNonNegativeInteger(
      'CONNECTION_RETRY_COUNT',
      environment.CONNECTION_RETRY_COUNT,
      3
    ),
    specFileRetries: parseNonNegativeInteger(
      'SPEC_FILE_RETRIES',
      environment.SPEC_FILE_RETRIES,
      0
    ),
    specFileRetriesDelay: parseNonNegativeInteger(
      'SPEC_FILE_RETRIES_DELAY',
      environment.SPEC_FILE_RETRIES_DELAY,
      0
    )
  };
}
