import { loadEnvironment } from '../../../src/config/env/environment.js';
import { createValidPracticeFormData } from '../../../src/data/practice-form.data.js';
import { PracticeFormPage } from '../../../src/pages/practice-form/practice-form.page.js';
import { verifySubmissionTable } from '../../../src/pages/practice-form/practice-form.verify.js';
import { TestLogger } from '../../../src/core/logger/test.logger.js';

describe('DemoQA Practice Form - Happy Flow', () => {
  it('should submit successfully when all required information is provided', async () => {
    const environment = loadEnvironment();
    const data = createValidPracticeFormData(0);
    const practiceForm = new PracticeFormPage(environment.baseUrl.origin);

    await TestLogger.step('Open Practice Form', async () => {
      await practiceForm.open();
    });

    await TestLogger.step('Fill Practice Form', async () => {
      await practiceForm.fillForm(data);
    });

    await TestLogger.step('Submit Practice Form', async () => {
      await practiceForm.submit();
    });

    await TestLogger.step('Verify submitted success table', async () => {
      await verifySubmissionTable(practiceForm, data);
    });
  });
});
