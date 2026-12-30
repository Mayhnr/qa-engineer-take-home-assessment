# Section 4 — Playwright UI automation

## Setup
    cd 04-playwright
    npm install
    npx playwright install chromium

Run with npm test; view the HTML report with npm run report.

The suite generates unique registration data and covers registration, incorrect-password login, savings-account opening and an own-account transfer confirmation. The wrong-password test requires a pre-created test account; replace the placeholder username in the test with that dedicated account.

**Limitations to resolve during execution:** Demo-site selectors and account state can vary. The transfer scenario currently verifies the confirmation message, not the debit/credit balances. Add balance assertions against the demo UI/API before treating that acceptance criterion as complete. Run locally and commit genuine screenshots/report output. Authored tests are not execution evidence.
