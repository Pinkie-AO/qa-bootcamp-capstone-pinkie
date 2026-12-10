# Defects

## DEF-01-Combined search and category filtering returns zero results

**Related scenario:** TS10

**Steps to reproduce:**
1. Open the home page.
2. Search for `pliers`.
3. Select the Pliers category under Hand Tools.

**Expected result:** Matching products should be displayed because search and category filters are expected to work together.

**Actual result:** Zero products are displayed.

**Additional observation:** Searching for `pliers` alone returns four products. Navigating directly through Categories → Hand Tools → Pliers displays products, including Bolt Cutters.

**Status:** Potential defect-requires investigation.

**Evidence:** Screenshot attached to the Notion deliverables page.(DEF01)