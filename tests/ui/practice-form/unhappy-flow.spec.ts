import { loadEnvironment } from '../../../src/config/env/environment.js';
import { createPracticeFormDataWithoutMobile } from '../../../src/data/practice-form.data.js';
import { PracticeFormPage } from '../../../src/pages/practice-form/practice-form.page.js';
import { TestLogger } from '../../../src/core/logger/test.logger.js';
import { verifyMobileValidation } from '../../../src/pages/practice-form/practice-form.verify.js';

describe('DemoQA Practice Form - Unhappy Flow', () => {
  it('should show a validation error when the mobile number is left out', async () => {
    const environment = loadEnvironment();
    const practiceForm = new PracticeFormPage(environment.baseUrl.origin);

    await TestLogger.step('Open Practice Form', async () => {
      await practiceForm.open();
    });

    await TestLogger.step('Fill form without mobile number', async () => {
      await practiceForm.fillForm(createPracticeFormDataWithoutMobile(1));
    });

    await TestLogger.step('Submit Practice Form', async () => {
      await practiceForm.submit();
    });

    await verifyMobileValidation(practiceForm);
  });
});
