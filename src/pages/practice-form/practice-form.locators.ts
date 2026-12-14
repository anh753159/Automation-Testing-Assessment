import { $ } from '@wdio/globals';

export const practiceFormLocators = {
  formTitle: () => $('//h1[normalize-space()="Practice Form"]'),
  firstName: () => $('//*[@id="firstName"]'),
  lastName: () => $('//*[@id="lastName"]'),
  email: () => $('//*[@id="userEmail"]'),
  gender1: () => $('//*[@id="gender-radio-1"]'),
  gender2: () => $('//*[@id="gender-radio-2"]'),
  gender3: () => $('//*[@id="gender-radio-3"]'),
  mobile: () => $('//*[@id="userNumber"]'),
  dateOfBirth: () => $('//*[@id="dateOfBirthInput"]'),
  dateMonthSelect: () => $('//select[contains(@class,"react-datepicker__month-select")]'),
  dateYearSelect: () => $('//select[contains(@class,"react-datepicker__year-select")]'),
  dateDay: (day: number) => $(
    `//div[contains(@class,"react-datepicker__day") and not(contains(@class,"outside-month")) and normalize-space()="${day}"]`
  ),
  subjects: () => $('//*[@id="subjectsInput"]'),
  hobby1: () => $('//*[@id="hobbies-checkbox-1"]'),
  hobby2: () => $('//*[@id="hobbies-checkbox-2"]'),
  hobby3: () => $('//*[@id="hobbies-checkbox-3"]'),
  picture: () => $('//*[@id="uploadPicture"]'),
  currentAddress: () => $('//*[@id="currentAddress"]'),
  stateDropdown: () => $('//*[@id="state"]'),
  cityDropdown: () => $('//*[@id="city"]'),
  submitButton: () => $('//*[@id="submit"]'),
  gender: (index: number) => $(
    `//*[@id="gender-radio-${index}"]`
  ),
  hobby: (index: number) => $(
    `//*[@id="hobbies-checkbox-${index}"]`
  ),
  stateOption: (state: string) => $(
    `//div[@role="option" and normalize-space()="${state}"]`
  ),
  cityOption: (city: string) => $(
    `//div[@role="option" and normalize-space()="${city}"]`
  )
};
