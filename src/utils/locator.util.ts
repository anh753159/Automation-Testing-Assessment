export function cssForLabel(targetFor: string): string {
  return `label[for="${targetFor}"]`;
}

export function xpathForDropdownOption(dropdownId: 'state' | 'city', option: string): string {
  return `//div[@id="${dropdownId}"]//div[contains(@class,"option") and normalize-space()="${option}"]`;
}
