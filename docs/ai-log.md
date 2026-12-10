# AI Usage Log – Release 2.4 Capstone

## 9 December 2026

| Task | Prompt / how AI was used | Why I used AI | My review or validation |
|---|---|---|---|
| Test plan preparation | Asked AI to review the test plan against the trainer's seven required headings and identify missing or unclear sections. | To check completeness and improve the organisation of the plan. | I reviewed the suggestions against the trainer's instructions and my own exploration notes. |
| Test scenario review | Asked AI to review scenario coverage, expected results and their sources. | To identify gaps in positive, negative, boundary and combined-filter testing. | I checked that expected results were grounded in the brief, API documentation or clearly stated assumptions. |
| Workshop preparation | Asked AI to prepare presentation slides from my top risks, scope, exclusions and assumptions. | To communicate my plan clearly during the workshop. | I checked that the slides reflected my actual test plan. |
| Workshop submission | Asked AI to help organise the workshop review submission. | To prepare clear, concise responses. | I corrected the feedback section when AI initially assumed I had presented and exchanged individual feedback. I had not presented, and the trainer did not provide feedback. |

## 10 December 2026 – Day 19

| Task | Prompt / how AI was used | Why I used AI | My review or validation |
|---|---|---|---|
| Automation prioritisation | Asked AI to help review the risk-based automation order and distinguish scenario priority from the order in which tests were implemented. | To focus testing on higher-risk scenarios while keeping the original prioritisation consistent. | I checked the proposed order against the test plan and the product owner's answers. |
| Playwright test implementation | Used AI to help write and troubleshoot the UI and API search tests, including the case-insensitive search scenario (TS03). | To improve test structure, assertions and reliability. | I ran the tests locally and checked that lowercase and uppercase searches returned the same four products. |
| Test synchronisation | Asked AI to investigate inconsistent test results and improve how the test waited for API responses and updated UI results. | To avoid unreliable tests caused by timing and asynchronous behaviour. | I verified the corrected test by running it and checking the API and UI results. |
| Manual exploratory testing | Used AI to help interpret the expected behaviour and distinguish TS14 (sorting direction) from TS19 (sorting across pages). | To ensure that different sorting behaviours were tested and documented accurately. | I performed the browser checks and recorded the actual product prices and page-boundary observations. |
| Test execution documentation | Asked AI to help update the execution results in `docs/test-plan.md`. | To document passed, inconclusive and not-executed scenarios clearly. | I checked the entries against my actual manual observations and automated test results. |
| Defect documentation | Asked AI to help organise the combined search and category filtering observation as DEF-01. | To make the problem reproducible and distinguish an observed issue from a confirmed defect. | I checked the reproduction steps and kept the status as a potential defect because the complete three-filter scenario was not verified. |
| Git and CI troubleshooting | Used AI to help review Git changes, prepare commits and investigate a CI environment configuration issue. | To publish the work and ensure the automated tests could run in GitHub Actions. | I checked the staged files, committed changes and verified the CI result after correcting the missing environment variable. |

## One useful idea AI raised

AI highlighted the importance of distinguishing sorting within a displayed page from sorting across multiple pages. It also helped identify the need to synchronise UI assertions with API responses rather than relying on fixed waits.

## One thing AI got wrong or missed

During the testing discussion, AI initially confused the purpose of TS14 and TS19. I asked for clarification, and we established that TS14 checks ascending and descending price order, while TS19 checks whether sorting remains correct across page boundaries.

AI also helped identify that the TS10 observation was only a partial check. I retained an inconclusive result rather than reporting the entire three-filter scenario as failed.

## My responsibility when using AI

I remain responsible for checking AI suggestions against the release brief, API documentation, observed behaviour and trainer instructions. I run and validate automated tests myself, verify manual observations in the application, and ensure that defect reports distinguish confirmed defects from potential issues. AI suggestions are not treated as evidence of expected behaviour.