import allure from '@wdio/allure-reporter';

export class TestLogger {
  static step<T>(name: string, action: () => T | Promise<T>): Promise<T> {
    console.log(`[STEP] ${name}`);

    return allure.step(name, async () => {
      return action();
    });
  }

  static action(message: string): void {
    console.log(`[ACTION] ${message}`);
  }

  static verification(label: string, expected: unknown, actual: unknown): void {
    const message = `[VERIFY] ${label} | expected=${String(expected)} | actual=${String(actual)}`;
    console.log(message);
    void allure.addStep(message);
  }

  static success(message: string): void {
    console.log(`[PASS] ${message}`);
  }

  static error(message: string, error?: unknown): void {
    console.error(`[FAIL] ${message}`);
    if (error) {
      console.error(error);
    }
  }
}
