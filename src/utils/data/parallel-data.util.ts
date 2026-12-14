export interface ParallelDataContext {
  readonly specTitle: string;
}

// Prefer explicit test data indexes in specs; this fallback supports future worker/title-based allocation.
export function getParallelDataIndex(recordCount: number, context?: ParallelDataContext): number {
  if (recordCount <= 1) {
    return 0;
  }

  const capabilityId = process.env.WDIO_WORKER_ID
    ?? process.env.WDIO_TEST_CAPABILITY
    ?? process.env.WDIO_WORKER;

  if (capabilityId) {
    const numericMatch = capabilityId.match(/\d+-(\d+)$/);
    if (numericMatch?.[1]) {
      return Number(numericMatch[1]) % recordCount;
    }
  }

  const title = context?.specTitle ?? '';
  if (title) {
    let hash = 0;
    for (let index = 0; index < title.length; index += 1) {
      hash = ((hash * 31) + title.charCodeAt(index)) >>> 0;
    }
    return hash % recordCount;
  }

  return Math.floor(Math.random() * recordCount);
}
