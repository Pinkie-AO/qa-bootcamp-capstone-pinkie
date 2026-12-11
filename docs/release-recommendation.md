# Toolshop Release 2.4 – Release Recommendation

## Recommendation: HOLD pending further testing

I recommend holding Toolshop Release 2.4 until further testing is completed because important scenarios remain unverified.

### 1. Testing completed and evidence

Testing covered seven of the 21 planned scenarios.

**Automated testing**

The following automated scenarios passed:

- **TS01 – UI product search by name:** Passed.
- **TS02 – API product search:** Passed.
- **TS03 – Case-insensitive search:** Passed.

An additional smoke test also passed. All four Playwright tests passed in the final local run.

Test evidence:
- [TS01 – UI search test](https://github.com/Pinkie-AO/qa-bootcamp-capstone-pinkie/blob/main/tests/TS01-search-products-by-name.spec.ts)
- [TS02 – API search test](https://github.com/Pinkie-AO/qa-bootcamp-capstone-pinkie/blob/main/tests/TS02-api-search-products-by-name.spec.ts)
- [TS03 – Case-insensitive search test](https://github.com/Pinkie-AO/qa-bootcamp-capstone-pinkie/blob/main/tests/TS03-search-case-insensitive.spec.ts)

During the initial TS03 test run, the test failed because it did not properly synchronise with the search API response and UI update. I investigated and improved the test synchronisation. The test subsequently passed. This was a test automation issue, not a confirmed application defect.

**Manual testing**

Four scenarios were tested manually:

- **TS10 – Combined search, category and price filters:** Passed. Searching for `pliers`, selecting the Pliers category and applying a $1–$200 price range retained the four expected products.
- **TS11 – Price boundaries:** Passed with a limitation. Products within the $10–$20 range were displayed, including a product priced at $10.07. No products were available at exactly $10.00 or $20.00 to verify the precise boundaries.
- **TS14 – Price sorting:** Passed. Ascending and descending price order produced the expected results.
- **TS19 – Sorting across multiple pages:** Passed. Products continued in ascending price order across the pages checked.

The execution observations and limitations are documented in the [test plan](test-plan.md).

### 2. Release criteria assessment

Some release criteria were met for the scenarios tested:

- Search by name and API search returned the expected results.
- Lowercase and uppercase searches returned equivalent results.
- The selected combined-filter scenario produced the expected results.
- The selected price-sorting scenarios produced the expected order.
- No confirmed application defects were identified during the testing completed so far.

However, the release criteria have not been fully met:

- Fourteen of the 21 planned scenarios were not executed.
- Exact minimum and maximum price boundary inclusion remains unverified.
- UI/API consistency was not tested.
- No-results behaviour was not tested.
- Search performance against the approximately two-second expectation was not tested.
- Several category, sustainability and sorting scenarios remain untested.

### 3. Biggest remaining risk

The biggest remaining risk is insufficient test coverage.

Although the completed scenarios produced positive results, 14 planned scenarios remain untested. This means there is not enough evidence to establish confidence in the application's overall search, filtering and sorting functionality.

If the release proceeds without further testing, the business would be accepting uncertainty about the unverified behaviours, including category filtering, no-results handling, UI/API consistency and search performance.

### 4. Defect assessment

No confirmed application defects were identified during the testing completed so far.

The initial TS03 failure was investigated and resolved through improved test synchronisation rather than an application fix.

The [defect report](defects.md) documents this assessment and the remaining coverage limitations.

### 5. What would change my recommendation?

I would reconsider the HOLD recommendation after:

- Completing the outstanding high-priority search and filtering scenarios.
- Verifying category filtering and no-results behaviour.
- Comparing UI and API search results.
- Testing search response time against the expected two-second target.
- Completing the remaining important sorting and filtering checks.
- Investigating and resolving any critical or high-impact defects identified.
- Re-running the automated suite and confirming that it passes.

If these checks pass and no critical or high-impact defects remain open, I would consider recommending Ship or Ship with known risks, depending on the remaining findings.

### 6. Conclusion

The completed tests provide positive evidence for selected search, combined-filtering and sorting scenarios. However, the remaining coverage gaps create significant uncertainty.

Therefore, my recommendation is to HOLD Toolshop Release 2.4 pending further testing and review of the outstanding risks.

### Supporting project evidence

- [Test plan](test-plan.md)
- [Defect report](defects.md)
- [Automated test suite](../tests/)
- [GitHub Actions – CI runs](https://github.com/Pinkie-AO/qa-bootcamp-capstone-pinkie/actions)