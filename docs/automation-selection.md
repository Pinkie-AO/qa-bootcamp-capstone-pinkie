# Release 2.4 – Automation Selection

## Selected scenarios for Thursday

| Scenario | Type | Automation check | Reason for selection |
|---|---|---|---|
| TS01 – Relevant product search | UI | Search for `pliers` and verify that displayed product names match the search term. | Product search is a core feature. The check is repeatable and protects against unrelated products appearing in results. |
| TS02 – API search results | API | Send `GET /products/search?q=pliers`, verify HTTP 200 and confirm every returned product name contains `pliers`. | The endpoint and query parameter are documented. The test can validate search results without relying on a fixed product count or product ID. |

## Scenario left out of the initial automation set

**TS14 – UI/API search consistency**

This is the next useful comparison, but I will leave it out initially because it requires comparing two result sets. I will first establish that the individual UI and API search checks work correctly.

## Checks remaining manual

- Combined search and category filtering.
- Price-range boundaries.
- Sustainability filtering.
- Sorting by name, price and CO₂ rating.
- No-results behaviour.
- Exploratory checks.

These checks remain part of the test plan and will still be performed manually.

## Thursday's automation objective

Implement and run the selected UI and API tests successfully, review the assertions, and confirm that the tests do not depend on fixed catalogue counts or product IDs.