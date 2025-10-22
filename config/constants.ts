export const TIMEOUTS = {
  element: 10000,
  navigation: 20000,
  animation: 2000,
  action: 15000
};

export const SELECTORS = {
  joinNow: 'a:has-text("Join Now")',
  nextButton: (text: string) => `button:has-text("${text}")`,
};
