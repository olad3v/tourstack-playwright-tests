import { test, expect } from '@playwright/test';
import { join } from 'node:path';

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus && !process.env.CI) {
    await page.pause();
  }
});

test('Create a Tourstack promoter account and complete all onboarding flows', async ({ page }) => {
  test.setTimeout(600000);

  const email = process.env.TOURSTACK_PROMOTER_EMAIL;
  const password = process.env.TOURSTACK_PROMOTER_PASSWORD;

  if (!email || !password) {
    throw new Error('Set TOURSTACK_PROMOTER_EMAIL and TOURSTACK_PROMOTER_PASSWORD in .env before running this test.');
  }

  const tourCloseButton = page.getByRole('button', { name: 'Close' });
  await page.addLocatorHandler(tourCloseButton, async (closeButton) => {
    await closeButton.click();
  });

  await page.goto('https://tourstack.ckrowd.com/en');
  await expect(page).toHaveURL('https://tourstack.ckrowd.com/en');
  await page.getByRole('link', { name: 'Get started', exact: true }).click();
  await expect(page).toHaveURL('https://tourstack.ckrowd.com/en/register');
  await page.getByRole('textbox', { name: 'First name' }).fill('Isaac');
  await page.getByRole('textbox', { name: 'Last name' }).fill('Test');
  await page.getByRole('textbox', { name: 'Email address' }).fill(email);
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
  await page.getByRole('textbox', { name: 'Confirm password' }).fill(password);
  await page.getByRole('checkbox', { name: 'I accept the Terms and' }).check();
  await page.getByRole('button', { name: 'Create account' }).click();

  await page.getByRole('button', { name: 'Promoter / Organizer Finance' }).click();
  await page.locator('input[type="file"]').first().setInputFiles(join(__dirname, 'upload.jpg'));
  await page.getByRole('textbox', { name: 'Legal Company Name*' }).fill('Ultimate Sounds');
  await page.getByRole('textbox', { name: 'Trading / DBA Name' }).fill('DJ Zulu');
  await page.getByLabel('Company Type*').selectOption('promoter');
  await page.getByRole('textbox', { name: 'Business Registration Number*' }).fill('RC 12344');
  await page.getByRole('textbox', { name: 'Tax ID / EIN / VAT*' }).fill('123456');
  await page.getByRole('button', { name: 'Date of Incorporation*' }).click();
  await page.getByRole('button', { name: 'Wednesday, November 4th, 2026' }).click();
  await page.getByRole('textbox', { name: 'Country of Incorporation*' }).fill('Nigeria');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Primary Business Address*' }).fill('Jos');
  await page.getByRole('textbox', { name: 'Country / Region of Operation*' }).fill('Nigeria');
  await page.getByRole('textbox', { name: 'City*' }).fill('Jos');
  await page.getByRole('textbox', { name: 'Phone Number*' }).fill('07058474711');
  await page.getByRole('textbox', { name: 'Bio*' }).fill('Afrobeat company');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('textbox', { name: 'Contact Name*' }).fill('Isaac Test');
  await page.getByRole('textbox', { name: 'Role*' }).fill('Manager');
  await page.getByRole('textbox', { name: 'Contact Email*' }).fill('olai93395@gmail.com');
  await page.getByRole('textbox', { name: 'Years in Business*' }).fill('5');
  await page.getByLabel('Company Size*').selectOption('6-20');
  await page.getByRole('textbox', { name: 'Average Events Per Year*' }).fill('12');
  await page.getByRole('textbox', { name: 'Markets / Regions Covered*' }).fill('lagos, ibadan');
  await page.getByRole('textbox', { name: 'Genres / Specialties*' }).fill('Afrobeat, Gospel');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('combobox', { name: 'Bank Name*' }).fill('OPay');
  await page.getByRole('option', { name: /OPay/i }).click();
  await page.getByRole('textbox', { name: 'Account Number / IBAN*' }).fill('7044995002');
  await page.getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('textbox', { name: 'SWIFT / BIC Code*' }).fill('OPAYNGLA');
  await page.getByRole('button', { name: 'Currency Preference*' }).click();
  await page.getByRole('option', { name: 'USD · US Dollar' }).click();
  await page.getByRole('button', { name: 'Payout Currency' }).click();
  await page.getByRole('option', { name: 'USD · US Dollar' }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  await page.getByRole('link', { name: 'Onboarding', exact: true }).click();
  await page.getByRole('button', { name: 'Service Provider Venue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('textbox', { name: 'Company / Organisation Name' }).fill('Ade Security Services');
  await page.getByRole('textbox', { name: 'Primary Contact Person' }).fill('Ade Test');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('isaacola498+test@gmail.com');
  await page.getByRole('combobox', { name: 'Country' }).fill('Nigeria');
  await page.getByRole('combobox', { name: 'City' }).fill('Jos');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('+2347058474711');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('button', { name: 'Security' }).click();
  await page.getByRole('button', { name: '–3 years' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('checkbox', { name: 'All information provided is' }).check();
  await page.getByRole('checkbox', { name: 'We consent to Tour Stack by' }).check();
  await page.getByRole('checkbox', { name: 'We understand that' }).check();
  await page.getByRole('textbox', { name: 'Authorised Representative Name' }).fill('Ade Test');
  await page.getByRole('textbox', { name: 'Date' }).fill('2026-10-30');
  await page.getByRole('button', { name: 'Submit Onboarding' }).click();

  await page.getByRole('button', { name: /Onboard another/i }).click();
  await page.getByRole('button', { name: 'Workforce Stage managers,' }).click();
  await page.getByRole('link', { name: 'Go to Workforce Registration' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Full Name' }).fill('David Test');
  await page.getByRole('textbox', { name: 'Preferred Name / Stage Name(' }).fill('David Test');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('07058474711');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('isaacolaniyi01+test@gmail.com');
  await page.getByRole('textbox', { name: 'City / Base Location' }).fill('lagos');
  await page.getByRole('textbox', { name: 'Country' }).fill('Nigeria');
  await page.getByRole('textbox', { name: 'Nationality' }).fill('Nigerian');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('button', { name: 'Photographer / Videographer' }).click();
  await page.getByRole('button', { name: '–7 years' }).click();
  await page.getByRole('button', { name: '–10,000' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Yes, I can move with the tour' }).click();
  await page.getByRole('button', { name: 'Yes', exact: true }).click();
  await page.getByRole('button', { name: 'No / Expired' }).click();
  await page.getByRole('textbox', { name: 'Standard Individual Day Rate' }).fill('100');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('textbox', { name: 'Full Legal Name (Electronic' }).fill('David Test');
  await page.getByRole('textbox', { name: 'Date' }).fill('2026-10-30');
  await page.getByRole('button', { name: 'Submit Registration' }).click();

  await page.getByRole('link', { name: 'Onboarding', exact: true }).click();
  await page.getByRole('button', { name: 'Artist Management Company' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('textbox', { name: 'Company / Management Firm Name' }).fill('Happy Gang');
  await page.getByRole('textbox', { name: 'Primary Contact Person' }).fill('James Test');
  await page.getByRole('textbox', { name: 'Email Address' }).fill('olaiyiisaac142+test@gmail.com');
  await page.getByRole('combobox', { name: 'Country of Registration' }).fill('Nigeria');
  await page.getByRole('combobox', { name: 'City' }).fill('Jos');
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('+2347058474711');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('button', { name: '–7 years' }).click();
  await page.getByRole('button', { name: '–10 acts' }).click();
  await page.getByRole('textbox', { name: 'Primary Genre(s)' }).fill('Afrobeat, hiphop');
  await page.getByRole('textbox', { name: 'Artists / Acts Represented' }).fill('Olamide');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByRole('checkbox', { name: 'All information provided is' }).check();
  await page.getByRole('checkbox', { name: 'We consent to Tour Stack by' }).check();
  await page.getByRole('checkbox', { name: 'We understand that' }).check();
  await page.getByRole('textbox', { name: 'Authorised Representative Name' }).fill('James Test');
  await page.getByRole('textbox', { name: 'Date' }).fill('2026-10-30');
  await page.getByRole('button', { name: 'Submit Onboarding' }).click();

  await page.getByRole('link', { name: 'Discovery' }).click();
  const youngJohnProject = page
    .getByText('Young John', { exact: true })
    .locator('xpath=ancestor::div[.//a[contains(normalize-space(.), "Submit Expression of Interest")]][1]');
  await expect(youngJohnProject).toBeVisible();
  await youngJohnProject.getByRole('link', { name: 'Submit Expression of Interest', exact: true }).click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Total Concerts Organised*' }).click();
  await page.getByRole('textbox', { name: 'Total Concerts Organised*' }).fill('20');
  await page.getByRole('textbox', { name: 'Largest Concert Capacity (' }).click();
  await page.getByRole('textbox', { name: 'Largest Concert Capacity (' }).fill('1,0000');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Tour Manager Name*' }).click();
  await page.getByRole('textbox', { name: 'Tour Manager Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Tour Manager Name*' }).fill('DJ Z');
  await page.getByRole('textbox', { name: 'Tour Manager Name*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Tour Manager Name*' }).fill('DJ Zulu');
  await page.getByRole('textbox', { name: 'Tour Manager Email' }).click();
  await page.getByRole('textbox', { name: 'Tour Manager Email' }).fill('o48271779+test@gmail.com');
  await page.getByRole('textbox', { name: 'Tour Manager Phone' }).click();
  await page.getByRole('textbox', { name: 'Tour Manager Phone' }).fill('07044775002');
  await page.getByRole('switch', { name: 'Confirmed' }).click();
  await page.getByRole('textbox', { name: 'Monthly Spotify Listeners' }).click();
  await page.getByRole('textbox', { name: 'Monthly Spotify Listeners' }).fill('25,0000');
  await page.getByRole('textbox', { name: 'YouTube Subscribers' }).click();
  await page.getByRole('textbox', { name: 'YouTube Subscribers' }).fill('50,0000');
  await page.getByRole('textbox', { name: 'Artist Instagram Followers' }).click();
  await page.getByRole('textbox', { name: 'Artist Instagram Followers' }).fill('120,0000');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Venue Name*' }).click();
  await page.getByRole('textbox', { name: 'Venue Name*' }).fill('eko hall');

  await page.getByRole('textbox', { name: 'Venue City / Market*' }).click();
  await page.getByRole('textbox', { name: 'Venue City / Market*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Venue City / Market*' }).fill('L');
  await page.getByRole('textbox', { name: 'Venue City / Market*' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Venue City / Market*' }).fill('Lagos');
  await page.getByRole('textbox', { name: 'Venue Capacity*' }).click();
  await page.getByRole('textbox', { name: 'Venue Capacity*' }).fill('8000');
  await page.getByText('Venue Name*Venue City /').click();
  await page.getByRole('textbox', { name: 'Estimated Rental Cost (USD)' }).fill('2,0000');
  await page.getByLabel('Venue Type*').click();
  await page.getByLabel('Venue Type*').selectOption('outdoor');
  await page.getByLabel('Venue Status*').selectOption('confirmed');
  await page.getByRole('textbox', { name: 'Expected Ticket Sales*' }).click();
  await page.getByRole('textbox', { name: 'Expected Ticket Sales*' }).fill('40,00');
  await page.getByRole('textbox', { name: 'Expected Occupancy (%)*' }).click();
  await page.getByRole('textbox', { name: 'Expected Occupancy (%)*' }).fill('80');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'Total Budget (USD)*' }).click();
  await page.getByRole('textbox', { name: 'Artist Fee / Guarantee*' }).click();
  await page.getByRole('textbox', { name: 'Artist Fee / Guarantee*' }).fill('20,0000');
  await page.getByRole('textbox', { name: 'Production & Technical Costs*' }).click();
  await page.getByRole('textbox', { name: 'Production & Technical Costs*' }).fill('8,0000');
  await page.getByRole('textbox', { name: 'Marketing & Promotion*' }).click();
  await page.getByRole('textbox', { name: 'Marketing & Promotion*' }).fill('4,0000');
  await page.locator('div').filter({ hasText: /^Total Projected Revenue$/ }).click();
  await page.getByRole('textbox', { name: 'Operations & Logistics*' }).click();
  await page.getByRole('textbox', { name: 'Operations & Logistics*' }).fill('3,0000');
  await page.getByRole('textbox', { name: 'Total Budget (USD)*' }).click();
  await page.getByRole('textbox', { name: 'Total Budget (USD)*' }).fill('35,0000');
  await page.getByRole('textbox', { name: 'Ticketing Revenue' }).click();
  await page.getByRole('textbox', { name: 'Ticketing Revenue' }).fill('20,0000');
  await page.getByRole('textbox', { name: 'Sponsorship Revenue' }).click();
  await page.getByRole('textbox', { name: 'Sponsorship Revenue' }).fill('5,0000');
  await page.getByRole('textbox', { name: 'Other Revenue' }).click();
  await page.getByRole('textbox', { name: 'Other Revenue' }).fill('1,0000');
  await page.getByRole('textbox', { name: 'Total Projected Revenue' }).click();
  await page.getByRole('textbox', { name: 'Total Projected Revenue' }).fill('30,0000');
  await page.getByRole('textbox', { name: 'Projected Net Profit / Loss' }).click();
  await page.getByRole('textbox', { name: 'Projected Net Profit / Loss' }).fill('1,0000');
  await page.getByRole('button', { name: 'Next' }).click();

  await page.locator('div:nth-child(2) > .flex.items-center.gap-2\\.5 > .w-4').first().click();
  await page.getByRole('checkbox', { name: 'Event Insurance Bundle' }).check();
  await page.getByRole('textbox', { name: 'Security & Crowd Management' }).click();
  await page.getByRole('textbox', { name: 'Security & Crowd Management' }).fill('private security service');
  await page.locator('.shrink-0.text-white > path').first().click();
  await page.getByRole('checkbox', { name: 'Event Insurance Bundle' }).uncheck();
  await page.getByRole('textbox', { name: 'Estimated Value / Sum Insured' }).click();
  await page.getByRole('textbox', { name: 'Estimated Value / Sum Insured' }).fill('1,5000');
  await page.getByRole('switch', { name: 'Yes' }).nth(1).click();
  await page.getByRole('textbox', { name: 'Amount Required (USD)' }).click();
  await page.getByRole('textbox', { name: 'Amount Required (USD)' }).fill('2,0000');
  await page.getByLabel('Preferred Financing Structure').selectOption('revShare');
  await page.locator('label:nth-child(4) > .w-4').click();
  await page.getByRole('checkbox', { name: 'Operations' }).check();

  await page.getByText('Bank Name*').click();
  await page.getByRole('combobox', { name: 'Bank Name*' }).click();
  await page.getByRole('combobox', { name: 'Bank Name*' }).click();
  await page.getByRole('combobox', { name: 'Bank Name*' }).press('CapsLock');
  await page.getByRole('combobox', { name: 'Bank Name*' }).fill('O');
  await page.getByRole('combobox', { name: 'Bank Name*' }).press('CapsLock');
  await page.getByRole('combobox', { name: 'Bank Name*' }).fill('Opay');
  await page.getByRole('option', { name: /OPay Digital Services Limited \(OPay\)/i }).click();
  await page.getByRole('textbox', { name: 'Account Number*' }).click();
  await page.getByRole('textbox', { name: 'Account Number*' }).click();
  await page.getByRole('textbox', { name: 'Account Number*' }).fill('7044995002');
  await page.getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('textbox', { name: 'BVN / Company RC Number' }).click();
  await page.getByRole('textbox', { name: 'BVN / Company RC Number' }).fill('12344');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('.w-5.h-5.rounded.border-2.shrink-0.mt-0\\.5').click();
  await page.getByRole('checkbox', { name: 'I have read and agree to the' }).check();
  await page.getByRole('button', { name: 'Submit Application' }).click();
});
