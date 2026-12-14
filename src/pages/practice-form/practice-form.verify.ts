import { basename } from 'node:path';
import { expect } from '@wdio/globals';
import type { PracticeFormData } from '../../types/practice-form.types.js';
import { TestLogger } from '../../core/logger/test.logger.js';
import type { PracticeFormPage } from './practice-form.page.js';

/** Verifies that an invalid or empty mobile number shows the expected browser validation state. */
export async function verifyMobileValidation(
  practiceForm: PracticeFormPage
): Promise<void> {
  await TestLogger.step('Verify mobile validation error', async () => {
    const validation = await practiceForm.getMobileValidationState();

    TestLogger.verification('Mobile input is invalid', true, validation.isInvalid);
    await expect(validation.isInvalid).toBe(true);

    TestLogger.verification('Mobile input is empty', true, validation.isEmpty);
    await expect(validation.isEmpty).toBe(true);

    // DemoQA/browser versions may render slightly different validation colors.
    const normalizedBorderColor = validation.borderColor.replace(/\s/g, '');
    const isRedBorder = validation.isInvalid
      && (
        validation.className.includes('field-error')
        || normalizedBorderColor !== 'rgb(206,212,218)'
        || normalizedBorderColor.includes('rgb(222')
      );

    TestLogger.verification(
      'Mobile input border is red',
      true,
      `${isRedBorder} (${validation.borderColor})`
    );
    await expect(isRedBorder).toBe(true);

    const modalDisplayed = await practiceForm.isSuccessModalDisplayed();
    TestLogger.verification('Success modal is not displayed', false, modalDisplayed);
    await expect(modalDisplayed).toBe(false);
  });
}

/** Verifies the success modal and every submitted value shown in the result table. */
export async function verifySubmissionTable(
  practiceForm: PracticeFormPage,
  data: PracticeFormData
): Promise<void> {
  await TestLogger.step('Verify submission modal', async () => {
    const isDisplayed = await practiceForm.isSuccessModalDisplayed();
    TestLogger.verification('Submission modal displayed', true, isDisplayed);
    await expect(isDisplayed).toBe(true);

    const title = await practiceForm.getSuccessModalTitle();
    TestLogger.verification('Submission modal title', 'Thanks for submitting the form', title);
    await expect(title).toBe('Thanks for submitting the form');
  });

  await TestLogger.step('Verify submitted table values', async () => {
    await verifyValue('Student Name', `${data.firstName} ${data.lastName}`);
    await verifyValue('Student Email', data.email);
    await verifyValue('Gender', data.gender);
    await verifyValue('Mobile', data.mobile);

    // Convert JSON date text to the format displayed in the submitted table.
    const dateMatch = /^([0-9]+) ([A-Za-z]+) ([0-9]+)$/.exec(data.dateOfBirth);
    if (!dateMatch) {
      throw new Error(`Invalid date of birth test data: ${data.dateOfBirth}`);
    }

    const monthNames: Record<string, string> = {
      Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April',
      May: 'May', Jun: 'June', Jul: 'July', Aug: 'August',
      Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December'
    };

    await verifyValue(
      'Date of Birth',
      `${dateMatch[1]} ${monthNames[dateMatch[2] ?? ''] ?? dateMatch[2]},${dateMatch[3]}`
    );
    await verifyValue('Subjects', data.subjects.join(', '));
    await verifyValue('Hobbies', data.hobbies.join(', '));
    await verifyValue('Picture', basename(data.picturePath));
    await verifyValue('Address', data.currentAddress);
    await verifyValue('State and City', `${data.state} ${data.city}`);

    /** Reads one submission-table row and compares its value with the expected test data. */
    async function verifyValue(label: string, expected: string): Promise<void> {
      const actual = await practiceForm.successModal.getSubmissionValue(label);
      TestLogger.verification(label, expected, actual);
      await expect(actual).toBe(expected);
    }
  });
}
