export interface BaseUrlConfig {
  readonly origin: string;
}

export function loadBaseUrlConfig(environment: NodeJS.ProcessEnv = process.env): BaseUrlConfig {
  const configuredUrl = environment.BASE_URL?.trim();

  if (!configuredUrl) {
    return { origin: 'https://demoqa.com' };
  }

  try {
    const parsedUrl = new URL(configuredUrl);

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
      throw new Error('BASE_URL must use HTTP or HTTPS.');
    }

    return {
      origin: parsedUrl.origin
    };
  } catch (error) {
    throw new Error(`Invalid BASE_URL: "${configuredUrl}".`, { cause: error });
  }
}
