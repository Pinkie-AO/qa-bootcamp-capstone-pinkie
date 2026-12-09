# Toolshop Release 2.4 – Test Plan

## 1. Scope

The testing will cover the following Release 2.4 features and behaviours:

- Product search by name, including relevant and unrelated search terms.
- Category filtering.
- Price range filtering.
- Combined search and filters.
- Sustainability filtering using the “show only eco-friendly products” option.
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

The following assumptions will be used until they can be confirmed by the Product Owner:

- Search should return products whose names contain the entered search term.
- Search should be case-insensitive.
- A search with no matching products should display a clear no-results message.
- Category, price and sustainability filters should work together with search.
- Changing the sort order should preserve the active search and filters.
- The minimum and maximum price boundaries should be inclusive.
- CO2 ratings should be sorted in the selected alphabetical direction.
- UI search results should match the corresponding API search results.
- The sustainability filter should display only products identified as eco-friendly.
- The meaning of “quick” should be confirmed with the Product Owner because no response-time threshold has been provided.

These assumptions will be checked against the Product Owner's answers.

## 4. Risks

| Risk | Likelihood | Impact | Why | A test idea |
|---|---|---|---|---|
| Search returns incorrect or unrelated products. | Medium | High | Shoppers may fail to find the products they need, leading to lost sales and reduced trust. | Search for `pliers` and verify that all returned products match the search term. |
| Category filters display products from the wrong category. | Medium | High | Shoppers may select a category but receive products they did not intend to browse. | Select Power Tools and verify that all displayed products belong to that category. |
| Combined search and filters return incorrect products. | Medium | High | Shoppers may receive results that do not satisfy all their selected conditions. | Select Hand Tools, search for `claw hammer` and verify every result matches both conditions. |
| Sustainability filter includes products that are not eco-friendly. | Medium | High | Shoppers relying on this filter may make purchasing decisions based on incorrect information. | Select show only eco-friendly products and verify that every result has the eco-friendly attribute set to true. |
| Price range filter includes products outside the selected range. | Medium | Medium | Shoppers may see products that do not meet their budgets. | Select a price range and verify that every displayed product falls within its boundaries. |
| Sorting displays products in the wrong order. | Medium | Medium | Shoppers may struggle to compare products or find the cheapest or most expensive option. | Sort by price from High to Low and verify that prices are in descending order. |
| Search and filter combinations return confusing results when no products match. | Medium | Medium | Shoppers may not understand whether there are no matching products or whether the website has failed. | Apply a search and category combination that returns no products and inspect the displayed message. |
| UI search results differ from API search results. | Medium | High | Inconsistent results may cause shoppers and the business to receive conflicting product information. | Search for `pliers` in the UI and API and compare the returned product names. |

## 5. Scenarios

| ID | Scenario | Steps | Expected result | Source of expected result | Type | Automate? |
|---|---|---|---|---|---|---|
| TS01 | Search returns relevant products. | 1. Open the Toolshop home page. 2. Search for `pliers`. 3. Review the returned product names. | Returned products should match the search term. | Assumption: product names should contain the search term. | UI | Yes |
| TS02 | Search does not return unrelated products. | 1. Send a GET request to `/products/search?q=pliers`. 2. Review the returned product names. | Returned products should match the search term, with no unrelated products. | Assumption: search results should contain relevant products only. API documentation: `/products/search` accepts a search phrase using the `q` parameter. | API | Yes |
| TS03 | Search handles different letter casing. | 1. Search for `pliers`. 2. Repeat the search using `PLIERS`. 3. Compare the results. | Both searches should return equivalent matching products. | Assumption: search is case-insensitive. | UI/API | Yes |
| TS04 | Search returns a clear result when no products match. | 1. Search for a term that does not match any product. 2. Inspect the results area. | A clear no-results message should be displayed without unrelated products. | Assumption: a search with no matches should display a clear message. | UI | Yes |
| TS05 | Category filter displays products from the selected category. | 1. Select Power Tools. 2. Review the displayed products. 3. Verify their category. | All displayed products should belong to Power Tools. | Brief: shoppers can narrow results by category. | UI | Yes |
| TS06 | Combined search and category filter return matching products. | 1. Select Hand Tools. 2. Search for `claw hammer`. 3. Review the results. | Every result should satisfy both the search term and selected category. | Assumption: search and category filters can be combined. | UI | Yes |
| TS07 | Price filter respects the selected minimum and maximum. | 1. Select a price range. 2. Review the prices of all returned products. 3. Check products at the minimum and maximum boundaries where available. | Every returned product should fall within the selected price range, including the boundaries. | Brief: shoppers can narrow results by price range. Assumption: boundaries are inclusive. | UI/API | Yes |
| TS08 | Price filter handles a range with no matching products. | 1. Select a price range with no matching products. 2. Inspect the results area. | No products outside the selected range should appear, and the page should communicate that there are no matching results. | Assumption: filters should return only matching products and show a clear no-results state. | UI | Yes |
| TS09 | Sustainability filter displays only eco-friendly products. | 1. Select “show only eco-friendly products”. 2. Review the returned products. 3. Check their eco-friendly attribute where available. | Every returned product should be identified as eco-friendly. | Assumption: the sustainability filter should return only eco-friendly products. | UI | Yes |
| TS10 | Sorting by price works in both directions. | 1. Select Price High to Low. 2. Verify the order of product prices. 3. Select Price Low to High. 4. Verify the order again. | Products should be ordered by price in descending and ascending order respectively. | API documentation: supported price sort values are `price,desc` and `price,asc`. | UI/API | Yes |
| TS11 | Sorting by name works in both directions. | 1. Select Name A–Z. 2. Verify alphabetical order. 3. Select Name Z–A. 4. Verify reverse alphabetical order. | Products should be ordered alphabetically in the selected direction. | API documentation: supported name sort values are `name,asc` and `name,desc`. | UI/API | Yes |
| TS12 | Sorting by CO2 rating works in both directions. | 1. Select CO2 rating A–E. 2. Review the order. 3. Select CO2 rating E–A. 4. Review the order again. | Products should be ordered by CO2 rating in the selected direction. | Assumption: CO2 ratings are sorted alphabetically in the selected direction. | UI | Yes |
| TS13 | Changing sort order preserves active filters. | 1. Select Hand Tools. 2. Search for `claw hammer`. 3. Change the sort order. 4. Review the results and active selections. | The search term and category filter should remain active, and the results should still satisfy both conditions. | Assumption: changing sort order preserves active search and filters. | UI | Yes |
| TS14 | UI and API return consistent search results. | 1. Search for `pliers` in the UI. 2. Send a GET request to `/products/search?q=pliers`. 3. Compare the returned product names. | The UI and API should return the same matching product names. | Assumption: UI search results should match the corresponding API search results. API documentation: `/products/search` uses the `q` search parameter. | UI/API | Yes |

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