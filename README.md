# Toolshop Release 2.4 – QA Capstone

This repository contains the QA capstone work for testing the Toolshop application's Release 2.4 search, filtering and sorting functionality.

The project uses TypeScript and Playwright for automated UI and API testing.

## Prerequisites

Before running the project, ensure you have:

- Node.js installed.
- npm installed.
- Git installed.
- A Chromium browser installed through Playwright.

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/Pinkie-AO/qa-bootcamp-capstone-pinkie.git
cd qa-bootcamp-capstone-pinkie
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright Chromium

```bash
npx playwright install chromium
```

### 4. Configure environment variables

Copy `.env.example` to `.env` in the project root.

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

The `.env` file contains the API configuration used by the tests. Check `.env.example` for the required variable names and values.

Do not commit `.env` or other files containing secrets.

## Running the tests

After completing the setup above, run the suite using:

```bash
npm test
```

This runs the Playwright test suite.

To run the TypeScript type check:

```bash
npx tsc --noEmit
```

To run the application/API health check:

```bash
npm run check
```

## Test suite coverage

The automated suite contains four Playwright tests:

| Test file | Coverage |
|---|---|
| `tests/smoke.spec.ts` | Checks that the application home page responds successfully. |
| `tests/TS01-search-products-by-name.spec.ts` | Tests UI product search by name. |
| `tests/TS02-api-search-products-by-name.spec.ts` | Tests API product search. |
| `tests/TS03-search-case-insensitive.spec.ts` | Checks that lowercase and uppercase searches return equivalent results. |

### Automated test results

All four Playwright tests passed in the final local test run.

The planned test scenarios TS01, TS02 and TS03 were automated and passed.

The smoke test provides an additional basic application availability check.

## Manual testing

The following scenarios were also tested manually:

| Scenario | Coverage | Result |
|---|---|---|
| TS10 – Combined search, category and price filters | Verified combined filtering using a search for `pliers`, the Pliers category and a price range. | Passed |
| TS11 – Minimum and maximum price boundaries | Tested the $10–$20 range. No products were available at exactly $10.00 or $20.00. | Passed with limitation |
| TS14 – Price sorting | Checked ascending and descending price order. | Passed |
| TS19 – Sorting across multiple pages | Checked ascending price order across result pages. | Passed |

Screenshots and supporting evidence for these manual checks are maintained in the bootcamp deliverables.

## Testing limitations and outstanding coverage

The project contains 21 planned test scenarios.

- 3 scenarios were automated and passed.
- 4 scenarios were tested manually.
- 14 scenarios were not executed.

The remaining scenarios include empty searches, whitespace handling, special characters, no-results behaviour, category filtering, other sorting options, sustainability filtering, performance and UI/API consistency.

The manual boundary test did not verify products priced at exactly $10.00 or $20.00 because such products were not available in the catalogue during testing.

Refer to [`docs/test-plan.md`](docs/test-plan.md) for the full scenarios, execution methods, results, observations and limitations.

## Defects

No confirmed application defects were identified during the testing completed so far.

The initial failure encountered while automating TS03 was investigated and resolved by improving test synchronisation. It was not confirmed as an application defect.

Testing was limited to selected scenarios, so the absence of confirmed defects does not establish that the application is free of defects.

Refer to [`docs/defects.md`](docs/defects.md) for the defect assessment and remaining coverage risks.

## Project structure

```text
qa-bootcamp-capstone-pinkie/
│
├── docs/
│   ├── test-plan.md
│   └── defects.md
│
├── pages/
│   └── search.page.ts
│
├── tests/
│   ├── smoke.spec.ts
│   ├── TS01-search-products-by-name.spec.ts
│   ├── TS02-api-search-products-by-name.spec.ts
│   └── TS03-search-case-insensitive.spec.ts
│
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── README.md
```

## Available scripts

| Command | Purpose |
|---|---|
| `npm test` | Runs the Playwright test suite. |
| `npm run check` | Runs the application/API health check. |
| `npx tsc --noEmit` | Checks TypeScript types without generating output. |

## Continuous Integration

The project uses GitHub Actions to run the automated test suite as part of continuous integration.

The workflow helps verify that the automated tests can run in the CI environment.

## Test documentation

- [Test Plan](docs/test-plan.md)
- [Defect Report](docs/defects.md)

## Application under test

- Website: https://practicesoftwaretesting.com
- API: https://api.practicesoftwaretesting.com

This project was completed as part of the Tana QA Bootcamp 2026 capstone.
