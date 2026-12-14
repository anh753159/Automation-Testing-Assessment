export interface ParallelConfig {
  readonly maxInstances: number;
}

export function loadParallelConfig(environment: NodeJS.ProcessEnv = process.env): ParallelConfig {
  const rawValue = environment.MAX_INSTANCES;

  if (!rawValue) {
    return { maxInstances: 1 };
  }

  const maxInstances = Number(rawValue);
  if (!Number.isInteger(maxInstances) || maxInstances <= 0) {
    throw new Error('MAX_INSTANCES must be a positive integer.');
  }

  return { maxInstances };
}
