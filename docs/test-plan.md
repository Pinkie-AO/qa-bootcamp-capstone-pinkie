# Toolshop Release 2.4 – Test Plan

## 1. Scope

The testing will cover the following Release 2.4 features and behaviours:

- Product search by name, including relevant and unrelated search terms.
- Category filtering.
- Price range filtering.
- Combined search and filters.
- Sustainability filtering using the "show only eco-friendly products" option.
- Sorting by product name, price and CO2 rating.
- Behaviour when no products match the selected search or filters.
- Consistency between UI search results and API search results.
- Correctness of displayed products when search, filters and sorting are used together.

Testing will use representative products and scenarios rather than a fixed catalogue count because the product catalogue may change.

## 2. Exclusions

| Excluded area | Reason for exclusion |
|---|---|
| Contact form submission | It is outside the Release 2.4 search, filter and sort requirements. |
| Sign-in and account management | These features are not part of the release requirements being tested. |
| Checkout and payment | Purchasing and payment workflows are outside the scope of this release. |
| Rental management | Rental management is not part of the main search, filter and sort requirements. |
| Full testing of every catalogue product | The catalogue changes during the week. Representative products and targeted scenarios will be used instead. |

## 3. Assumptions

The following assumptions and confirmed requirements will guide testing:

- Search is case-insensitive and matches partial text anywhere in a product name. **Source: Product Owner's answers.**
- An empty search displays the full product catalogue. **Source: Product Owner's answers.**
- Leading and trailing spaces in search terms are ignored. **Source: Product Owner's answers.**
- Special characters are treated as plain text and must not break the page. **Source: Product Owner's answers.**
- Search, category and price filters can be combined, and all selected conditions must apply together. **Source: Product Owner's answers.**
- Both minimum and maximum price boundaries are inclusive. **Source: Product Owner's answers.**
- Sorting applies to all matching results, not only the currently visible page. **Source: Product Owner's answers.**
- Equal-priced products will be ordered alphabetically by product name as a tie-breaker. **Source: Testing assumption; not decided by the Product Owner.**
- A search or filter combination with no matching products displays a clear no-results message rather than a blank page. **Source: Product Owner's answers.**
- Normal search operations should complete within approximately two seconds. **Source: Product Owner's answers.**
- Changing sort order should preserve active search and filters. **Source: Testing assumption; not explicitly confirmed.**
- UI search results should match the corresponding API search results. **Source: Testing assumption.**
- The sustainability filter should display only products identified as eco-friendly. **Source: Testing assumption.**
- CO2 ratings should be sorted in the selected alphabetical direction. **Source: Testing assumption.**
- Mobile and accessibility testing are excluded from this release because their requirements have not been decided. **Source: Testing assumption.**
- Long search terms should not break the page. The maximum permitted search length and expected handling remain undefined. **Source: Testing assumption.**

## 4. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Search returns incorrect or unrelated products, including when matching partial names or different letter cases. | Medium | High | Test partial-name searches, case variations and verify every returned product name matches the search term. |
| Leading or trailing spaces cause incorrect search results. | Medium | Medium | Test searches with spaces before and after the search term. |
| Special characters cause incorrect results or break the page. | Medium | High | Test special characters as plain-text search input and verify the page remains functional. |
| Category filtering returns products from the wrong category. | Medium | High | Verify that every returned product belongs to the selected category. |
| Combined search, category and price filters do not apply together correctly. | Medium | High | Test all three filters together and verify that every result satisfies all selected conditions. |
| Price filtering excludes products at the minimum or maximum boundary. | Medium | Medium | Test both inclusive price boundaries and products outside the range. |
| Sustainability filtering returns products that do not meet the expected condition. | Medium | Medium | Verify returned products against the sustainability information available for each product. |
| Sorting produces an incorrect order or sorts only the visible page instead of all matching results. | Medium | High | Verify the ordering across all matching results, including products on subsequent pages. |
| Equal-priced products have an inconsistent or unexpected order. | Medium | Low | Apply the documented alphabetical-by-name tie-breaker assumption and verify consistent ordering. |
| Search or filter combinations with no matching products display a blank or confusing page. | Medium | Medium | Verify that a clear no-results message is displayed. |
| Search takes longer than approximately two seconds under normal conditions. | Medium | Medium | Measure search response time under normal conditions and record the result. |
| UI search results do not match the corresponding API results. | Medium | High | Compare representative UI and API search results. |

## 5. Test Scenarios

| ID | Scenario | Test type | Expected result | Source | Execution method | Execution result |
|---|---|---|---|---|---|---|
| TS01 | Search for relevant products by name using `pliers`. | UI | All displayed products contain the search term in their names; unrelated products are excluded. | Product Owner's answers | Automated | **PASS** – Automated test passed. |
| TS02 | Search products through the API using `pliers`. | API | The API returns a successful response and all returned product names match the search term. | Product Owner's answers and API documentation | Automated | **PASS** – Automated test passed. |
| TS03 | Search using different letter cases, such as `pliers` and `PLIERS`. | UI | Both searches return equivalent matching results. | Product Owner's answers | Automated | **PASS** – Both lowercase and uppercase searches returned the same four relevant products. The initial test run failed because the test did not properly synchronize with the search API response and UI update. This was corrected and the test subsequently passed. |
| TS04 | Submit an empty search. | UI | The full product catalogue is displayed. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS05 | Search using leading and trailing spaces, such as ` pliers `. | UI | Spaces are ignored and the results match a search for `pliers`. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS06 | Search using special characters. | UI | Special characters are treated as plain text and the page does not break. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS07 | Search for a product that does not exist. | UI | A clear no-results message is displayed; the page is not blank. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS08 | Filter products by category, such as Power Tools. | UI | Only products belonging to the selected category are displayed. | Test plan scope | Not executed | **NOT EXECUTED** |
| TS09 | Combine search and category filters. | UI | All displayed products match the search term and selected category. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS10 | Combine search, category and price filters. | UI | All displayed products satisfy the search term, selected category and price range. | Product Owner's answers | Manual | **PASS** – Searching for `pliers` returned four products. Selecting the Pliers category retained the four products. Applying a broad $1–$200 price range also retained the four products. The combined filters displayed the expected results. |
| TS11 | Filter products using minimum and maximum price boundaries. | UI | Products priced exactly at either boundary are included. | Product Owner's answers | Manual | **PASS – Manual check, with limitation.** Applied a $10–$20 price range. Products within the selected range were displayed, including one priced at $10.07. No products priced exactly $10.00 or $20.00 were available to verify exact boundary inclusion. |
| TS12 | Apply a price range that has no matching products. | UI | A clear no-results message is displayed. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS13 | Filter products using the sustainability option. | UI | Only products meeting the assumed eco-friendly condition are displayed. | Testing assumption | Not executed | **NOT EXECUTED** |
| TS14 | Sort products by price in ascending and descending order. | UI | All matching products are sorted in the selected price order. | API documentation and Product Owner's answers | Manual | **PASS – Manual check.** With the price filter set to $0–$100, Slip Joint Pliers appeared first in ascending order at $9.17. Drawer Tool Cabinet appeared first in descending order at $89.55. Subsequent products followed decreasing price order. |
| TS15 | Sort products by name in ascending and descending order. | UI | All matching products are sorted in the selected name order. | API documentation | Not executed | **NOT EXECUTED** |
| TS16 | Sort products by CO2 rating in both directions. | UI | Products follow the selected alphabetical CO2 order. | Testing assumption | Not executed | **NOT EXECUTED** |
| TS17 | Sort products with equal prices. | UI | Products with equal prices are ordered alphabetically by name. | Testing assumption | Not executed | **NOT EXECUTED** |
| TS18 | Change sort order while search and filters are active. | UI | The active search and filters remain applied after sorting. | Testing assumption | Not executed | **NOT EXECUTED** |
| TS19 | Verify sorting across multiple result pages. | UI | Sorting applies to all matching results, not just the visible page. | Product Owner's answers | Manual | **PASS – Manual check.** With the price filter set to $0–$100 and ascending sort selected, page 1 ended with Slip Joint Pliers at $9.17. Page 2 started with a measuring tape at $10.07 and ended with a claw hammer with a shock reduction grip at $13.41. Products on page 2 continued in ascending price order. |
| TS20 | Measure search response time under normal conditions. | Performance | Search completes within approximately two seconds. | Product Owner's answers | Not executed | **NOT EXECUTED** |
| TS21 | Compare UI and API search results for `pliers`. | UI/API | The corresponding UI and API results are consistent. | Testing assumption and API documentation | Not executed | **NOT EXECUTED** |

## 6. Test data and environment

### Test data

- Search terms: `pliers`, `claw hammer`, a term with different letter casing, and a term with no matching products.
- Categories: Hand Tools and Power Tools.
- Price ranges: representative available price ranges, including checks at the selected minimum and maximum boundaries.
- Sorting options: Name A–Z, Name Z–A, Price High to Low, Price Low to High, CO2 rating A–E and CO2 rating E–A.
- Sustainability: products identified as eco-friendly and products not identified as eco-friendly, where available.
- Product names and prices will be obtained from the live catalogue and API responses during testing. Product IDs and total product counts will not be hardcoded.

### Test environment

- **UI:** Live Toolshop website – https://practicesoftwaretesting.com
- **API:** Toolshop API – https://api.practicesoftwaretesting.com
- **API documentation:** Toolshop API documentation.
- **Automation tool:** Playwright with TypeScript.
- **Browser:** Chromium.
- **Test location:** Local development environment and the live Toolshop website and API.

Testing will use the live application as the available representation of Release 2.4. The release recommendation will therefore be based on the assumption that the live application reflects the release under review.

## 7. Release criteria

### Ship

Recommend ship when:

- All planned high-risk scenarios pass.
- Search, category filtering, price filtering and sorting return correct results.
- Combined search and filter scenarios behave as expected.
- No critical or high-impact defects remain open.
- UI and API search results are consistent.
- No-results behaviour is clear and does not display unrelated products.
- Automated tests pass against the tested live application.

### Hold

Recommend hold when:

- Search returns unrelated products or fails to return relevant products.
- Category or price filters return products that do not satisfy the selected conditions.
- Combined filters produce incorrect results.
- The sustainability filter includes products that are not eco-friendly.
- Sorting produces incorrect ordering.
- UI and API results show unexplained differences.
- A critical or high-impact defect remains unresolved.
- Important scenarios cannot be completed or verified, leaving significant uncertainty about the release.

### Ship with known risks

Recommend ship with known risks when:

- All critical and high-risk scenarios pass.
- No critical or high-impact defects remain open.
- Remaining defects are limited to lower-impact behaviours.
- The known risks are documented and their impact is understood.
- The Product Owner or relevant release decision-maker accepts the remaining risks.

The final recommendation will also consider the Product Owner's answers and any agreed response-time expectation for the requirement that results should be quick.