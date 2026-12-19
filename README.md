# TourStack Playwright Test

This repository contains a Playwright end-to-end test for the TourStack campus takeover event experience on <https://tourstack.ckrowd.com/en>.

The test exercises the visible browser flows used to register as a promoter, complete the related onboarding journeys, discover an event project, and submit an expression of interest.

## Test coverage

The main test is in [`tests/tourstack test.spec.ts`](tests/tourstack%20test.spec.ts). It covers three parts of the campus takeover journey:

1. **Promoter registration and onboarding**
   - Create a promoter account.
   - Complete promoter company, contact, and payout details.

2. **Campus ecosystem onboarding**
   - Add a service-provider organization and complete its security onboarding.
   - Register workforce for the tour.
   - Add an artist-management company and complete its onboarding.

3. **Campus takeover project application**
   - Open Discovery.
   - Find the Young John project.
   - Complete the expression-of-interest form.
   - Provide venue, budget, revenue, financing, and payout information.
   - Submit the application.

## Requirements

- Node.js with npm
- Playwright Chromium browser
- An authorized TourStack test account
- A writable test environment for registration and onboarding data

Install the project dependencies and Chromium from the repository root:

```bash
npm ci
npx playwright install chromium
```

## Configure test data

Copy the environment template:

```bash
cp .env.example .env
```

Update `.env` with authorized TourStack test-account credentials:

| Variable | Purpose |
|---|---|
| `TOURSTACK_PROMOTER_EMAIL` | Promoter account email |
| `TOURSTACK_PROMOTER_PASSWORD` | Promoter account password |

The template also includes placeholder variables for provider, workforce, and artist-management accounts. Keep real credentials in `.env`; it is ignored by Git.

Never commit passwords, account information, or sensitive test output.

## Run the campus takeover test

Run the test in Chromium:

```bash
npx playwright test "tests/tourstack test.spec.ts" --project=chromium
```

Run the test in headed mode for interactive observation:

```bash
npx playwright test "tests/tourstack test.spec.ts" --project=chromium --headed
```

List the discovered test cases without executing them:

```bash
npx playwright test "tests/tourstack test.spec.ts" --project=chromium --list
```

Open the Playwright HTML report after a run:

```bash
npx playwright show-report
```

The test has a 10-minute maximum duration. The suite runs sequentially in one Chromium worker.

## Live-data behavior

This test creates and updates live application data by registering an account and submitting onboarding and expression-of-interest information. Run it only against an environment approved for Playwright testing.

Before rerunning the test:

- Use a new or reusable account as appropriate for the test environment.
- Confirm that the project and Discovery listings still exist.
- Verify that the file `tests/upload.jpg` is present if the current application requires a promoter logo or document upload.
- Update test values if required fields, options, or dates have changed.

The test uses fixed example values for company, contact, bank, artist, venue, and application details. Review those values before running them in a shared environment.

## Configuration

`playwright.config.ts` currently:

- Discovers tests in `tests/`
- Runs with `fullyParallel: false`
- Uses one worker
- Runs Chromium headed locally and headless in CI
- Loads `.env` through `dotenv/config`
- Uses the HTML reporter
- Enables tracing on the first retry

## Troubleshooting

- **Missing credentials:** Set `TOURSTACK_PROMOTER_EMAIL` and `TOURSTACK_PROMOTER_PASSWORD` in `.env`.
- **Missing upload file:** Confirm `tests/upload.jpg` exists and is a valid image.
- **Locator not found:** Accessible names or form options may have changed. Recheck the visible label in TourStack and update the matching Playwright locator.
- **Multiple elements match:** Use an exact role name or add a more specific label.
- **Registration or onboarding fails:** Verify that the test account is not already registered and that required live data is still available.
- **Test pauses after failure:** The test pauses for local debugging on failure. Resume in Playwright Inspector or stop the run and remove the pause before unattended execution.
