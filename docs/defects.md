# Defect Report

## TS03 – Initial case-insensitive search test failure

- **Where:** Product search – case-insensitive search.
- **Environment:** Playwright automated testing, Chromium, Toolshop application, 10 December 2026.
- **Steps to reproduce:**
  1. Run the TS03 case-insensitive search test.
  2. Search for `pliers` in lowercase.
  3. Search for `PLIERS` in uppercase.
  4. Compare the displayed product results.
- **Expected:** Both searches should return the same relevant products, regardless of letter case.
- **Actual:** During the initial test run, lowercase `pliers` returned nine results, including unrelated products such as Bolt Cutters, while uppercase `PLIERS` returned four relevant products.
- **Evidence:** Screenshots of the initial failed test and the subsequent passing test are attached to the Notion deliverables page.
- **Severity:** Not applicable as a confirmed product defect; the investigation identified a test synchronization issue.
- **Investigation and resolution:** The test was not waiting for the search API response and corresponding UI update before checking the results. We added API response synchronization, status checks and result validation. The subsequent test passed, with both searches returning the same four products.
- **Status:** Investigated and resolved at the test automation level. No confirmed application defect.