import { browser } from '@wdio/globals';
import { BasePage } from '../../core/base/BasePage.js';
import { ModalComponent } from '../../components/modal/modal.component.js';
import type { PracticeFormData } from '../../types/practice-form.types.js';
import { routes } from '../../constants/routes.js';
import { WaitUtil } from '../../utils/wait/wait.util.js';
import { TestLogger } from '../../core/logger/test.logger.js';
import { practiceFormLocators } from './practice-form.locators.js';
import { modalLocators } from '../../components/modal/modal.locators.js';

export class PracticeFormPage extends BasePage {
  readonly successModal = new ModalComponent();

  constructor(baseUrl: string) {
    super(baseUrl);
  }

  /** Opens the Practice Form route and waits for the page to finish loading. */
  async open(): Promise<void> {
    await TestLogger.step('Open Practice Form page', async () => {
      await super.open(routes.practiceForm);
    });
  }

  /** Checks whether the submission success modal is currently visible. */
  async isSuccessModalDisplayed(timeout?: number): Promise<boolean> {
    return this.isDisplayed(modalLocators.root(), timeout);
  }

  /** Returns the title text displayed in the submission success modal. */
  async getSuccessModalTitle(timeout?: number): Promise<string> {
    return this.getText(
      modalLocators.title(),
      'Submission modal title',
      timeout
    );
  }

  /** Waits for the Practice Form heading and reports whether it is displayed. */
  async isFormTitleDisplayed(): Promise<boolean> {
    await WaitUtil.forDisplayed(practiceFormLocators.formTitle(), 'Practice Form title');
    return practiceFormLocators.formTitle().isDisplayed();
  }

  /** Fills all available Practice Form fields with the supplied test data. */
  async fillForm(data: PracticeFormData): Promise<void> {
    TestLogger.action(`Fill Practice Form for ${data.firstName} ${data.lastName}`);
    await this.setValue(practiceFormLocators.firstName(), data.firstName, 'first name input');
    await this.setValue(practiceFormLocators.lastName(), data.lastName, 'last name input');
    await this.setValue(practiceFormLocators.email(), data.email, 'email input');

    // DemoQA exposes radio/checkbox inputs but normal WebDriver click can be affected by overlays.
    await browser.execute((genderId: string) => {
      const genderInput = document.querySelector(genderId);
      genderInput?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    }, `#gender-radio-${this.genderIndex(data.gender)}`);

    if (data.mobile) {
      await this.setValue(practiceFormLocators.mobile(), data.mobile, 'mobile number input');
    }

    await this.selectDateOfBirth(data.dateOfBirth);

    for (const subject of data.subjects) {
      await practiceFormLocators.subjects().setValue(subject);
      await browser.keys('Enter');
    }

    for (const hobby of data.hobbies) {
      await browser.execute((hobbyId: string) => {
        const hobbyInput = document.querySelector(hobbyId);
        hobbyInput?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      }, `#hobbies-checkbox-${this.hobbyIndex(hobby)}`);
    }

    await practiceFormLocators.picture().setValue(data.picturePath);
    await this.setValue(
      practiceFormLocators.currentAddress(),
      data.currentAddress,
      'current address input'
    );

    await this.openDropdown(practiceFormLocators.stateDropdown(), 'state dropdown', '#state');
    await this.selectDropdownOption(
      practiceFormLocators.stateOption(data.state),
      `${data.state} state option`,
      '#state',
      data.state
    );

    await this.openDropdown(practiceFormLocators.cityDropdown(), 'city dropdown', '#city');
    await this.selectDropdownOption(
      practiceFormLocators.cityOption(data.city),
      `${data.city} city option`,
      '#city',
      data.city
    );
  }

  /** Clicks the form Submit button. */
  async submit(): Promise<void> {
    await TestLogger.step('Submit Practice Form', async () => {
      await this.click(practiceFormLocators.submitButton(), 'Submit button');
    });
  }

  /** Reads mobile validation state for invalid, empty, border, and CSS assertions. */
  async getMobileValidationState(): Promise<{
    readonly isInvalid: boolean;
    readonly isEmpty: boolean;
    readonly borderColor: string;
    readonly className: string;
  }> {
    await WaitUtil.forDisplayed(practiceFormLocators.mobile(), 'mobile number input');

    return browser.execute((selector: string) => {
      const mobileInput = document.querySelector(selector) as HTMLInputElement | null;
      if (!mobileInput) {
        return { isInvalid: false, isEmpty: false, borderColor: '', className: '' };
      }

      const borderColor = getComputedStyle(mobileInput).borderColor;
      return {
        isInvalid: mobileInput.matches(':invalid'),
        isEmpty: mobileInput.value.trim().length === 0,
        borderColor,
        className: mobileInput.className
      };
    }, '#userNumber');
  }

  /** Checks whether the mobile number field matches the browser's :invalid selector. */
  async isMobileInvalid(): Promise<boolean> {
    await WaitUtil.forDisplayed(practiceFormLocators.mobile(), 'mobile number input');
    return browser.execute((selector: string) => {
      const mobileInput = document.querySelector(selector) as HTMLInputElement | null;
      return mobileInput?.matches(':invalid') ?? false;
    }, '#userNumber');
  }

  /** Selects a React-Select option by typing its text and pressing Enter to bypass overlays. */
  private async selectDropdownOption(
    _option: ChainablePromiseElement,
    _description: string,
    containerId: string,
    optionText: string
  ): Promise<void> {
    await browser.execute((selector: string) => {
      const container = document.querySelector(selector);
      const input = container?.querySelector('input') as HTMLInputElement | null;
      input?.focus();
    }, containerId);

    await browser.keys(optionText);
    await browser.keys('Enter');
  }

  /** Scrolls to a React-Select dropdown and focuses its internal text input. */
  private async openDropdown(
    dropdown: ChainablePromiseElement,
    description: string,
    dropdownId: string
  ): Promise<void> {
    await WaitUtil.forDisplayed(dropdown, description);
    await dropdown.scrollIntoView();
    await browser.execute((selector: string) => {
      const dropdownElement = document.querySelector(selector);
      const input = dropdownElement?.querySelector('input') as HTMLInputElement | null;
      input?.focus();
    }, dropdownId);
  }

  /** Selects the date of birth through month, year, and day picker controls. */
  private async selectDateOfBirth(dateOfBirth: string): Promise<void> {
    const dateMatch = /^([0-9]+) ([A-Za-z]+) ([0-9]+)$/.exec(dateOfBirth);
    if (!dateMatch) {
      throw new Error(`Invalid date of birth test data: ${dateOfBirth}`);
    }

    const day = Number(dateMatch[1]);
    const month = dateMatch[2] ?? '';
    const year = dateMatch[3] ?? '';

    await this.click(practiceFormLocators.dateOfBirth(), 'date of birth input');
    await practiceFormLocators.dateMonthSelect().selectByVisibleText(this.fullMonthName(month));
    await practiceFormLocators.dateYearSelect().selectByVisibleText(year);
    await this.click(practiceFormLocators.dateDay(day), `date day ${day}`);
  }

  /** Converts abbreviated month names into the text expected by the date picker. */
  private fullMonthName(month: string): string {
    const monthNames: Record<string, string> = {
      Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April',
      May: 'May', Jun: 'June', Jul: 'July', Aug: 'August',
      Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December'
    };

    return monthNames[month] ?? month;
  }

  /** Maps a gender text value to DemoQA's radio input index. */
  private genderIndex(gender: PracticeFormData['gender']): number {
    return gender === 'Male' ? 1 : gender === 'Female' ? 2 : 3;
  }

  /** Maps a hobby text value to DemoQA's checkbox input index. */
  private hobbyIndex(hobby: PracticeFormData['hobbies'][number]): number {
    return hobby === 'Sports' ? 1 : hobby === 'Reading' ? 2 : 3;
  }
}
