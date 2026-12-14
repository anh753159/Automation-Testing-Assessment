import { $ } from '@wdio/globals';

export const modalLocators = {
  root: () => $('.modal-content'),
  title: () => $('#example-modal-sizes-title-lg'),
  closeButton: () => $('#closeLargeModal'),
  submissionValue: (label: string) => $(
    `//div[contains(@class,"modal-content")]//tbody/tr[td[1][normalize-space()="${label}"]]/td[2]`
  )
};
