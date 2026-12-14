import { loadEnvironment } from '../../config/env/environment.js';
import { WaitUtil } from '../../utils/wait/wait.util.js';
import { modalLocators } from './modal.locators.js';

export class ModalComponent {
  private readonly timeout = loadEnvironment().timeouts.longElement;



  async getSubmissionValue(label: string, timeout?: number): Promise<string> {
    const resolvedTimeout = timeout ?? this.timeout;

    await WaitUtil.forDisplayed(
      modalLocators.submissionValue(label),
      `${label} submission value`,
      resolvedTimeout
    );

    return modalLocators.submissionValue(label).getText();
  }

  async close(timeout?: number): Promise<void> {
    const resolvedTimeout = timeout ?? this.timeout;

    await modalLocators.closeButton().scrollIntoView();
    await WaitUtil.forClickable(
      modalLocators.closeButton(),
      'Modal close button',
      resolvedTimeout
    );
    await modalLocators.closeButton().click();
  }
}
