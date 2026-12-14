import { z } from 'zod';
import {
  loadTimeoutConfig,
  type EnvironmentName,
  type TimeoutConfig
} from '../timeout/timeout.config.js';
import {
  loadParallelConfig,
  type ParallelConfig
} from '../parallel/parallel.config.js';
import {
  loadRetryConfig,
  type RetryConfig
} from '../retry/retry.config.js';
import {
  loadBaseUrlConfig,
  type BaseUrlConfig
} from '../base-url/base-url.config.js';

const environmentSchema = z.object({
  APP_ENV: z.enum(['local', 'dev', 'staging', 'ci']).default('local'),
  HEADLESS: z.enum(['true', 'false']).default('true'),
  MAX_INSTANCES: z.coerce.number().int().positive().default(1),
  CONNECTION_RETRY_COUNT: z.coerce.number().int().nonnegative().default(3),
  SPEC_FILE_RETRIES: z.coerce.number().int().nonnegative().default(0),
  SPEC_FILE_RETRIES_DELAY: z.coerce.number().int().nonnegative().default(0)
});

export type Environment = z.infer<typeof environmentSchema> & {
  readonly baseUrl: BaseUrlConfig;
  readonly timeouts: TimeoutConfig;
  readonly parallel: ParallelConfig;
  readonly retry: RetryConfig;
};

export function loadEnvironment(overrides: NodeJS.ProcessEnv = process.env): Environment {
  const result = environmentSchema.safeParse(overrides);

  if (!result.success) {
    throw new Error(`Invalid environment configuration:\n${result.error.toString()}`);
  }

  return {
    ...result.data,
    baseUrl: loadBaseUrlConfig(overrides),
    timeouts: loadTimeoutConfig(result.data.APP_ENV as EnvironmentName, overrides),
    parallel: loadParallelConfig(overrides),
    retry: loadRetryConfig(overrides)
  };
}
