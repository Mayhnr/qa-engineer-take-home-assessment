# QA Engineer Take-Home Assessment

This repository contains the assessment work and supporting automation for the QA Engineer (Mid-Level) take-home.

## Repository structure
- 01-business-logic — wallet transfer rules and business scenarios
- 02-postman — ParaBank REST API collection and environment
- 03-appium — Java / TestNG Android automation project
- 04-playwright — Playwright web UI automation project
- 05-security — security checklist and execution record
- 06-bug-reports — bug report template and observation log
- 07-test-cases — wallet transfer test cases
- 08-database — SQL reconciliation and anomaly queries
- 09-performance — k6 practice API performance script
- evidence — time tracker template and evidence folder

## Important execution status
The repository includes authored test assets and designed test cases. **Not all tests have been executed.** No bug findings, performance measurements, screenshots, or pass/fail outcomes are claimed unless backed by evidence committed to this repository. Before submission, run the suites in the required local environments, adapt any selectors/schema names as necessary, and add genuine evidence.

The assessment allows three hours of active working time. Fill the time tracker using actual times and attach the required screenshot; do not backdate or estimate it.

## Quick start
- Postman: import 02-postman/collection.json and 02-postman/environment.json. The collection uses ParaBank's published OpenAPI paths. Run login, list accounts, then the remaining requests. Ensure the demo user has at least two accounts before running transfer.
- Appium: follow 03-appium/README.md; requires Java, Maven, Appium 2, emulator and the supplied APK.
- Playwright: from 04-playwright run npm install, npx playwright install chromium, then npm test.
- k6: from 09-performance run k6 run wallet-api.js. It targets the k6 practice API only, with a maximum of 10 VUs and 1m45s staged duration.

## Candidate profile
QA Engineer with 4+ years of experience across fintech and API-driven products. Experience includes functional, API, integration, end-to-end and regression testing, using tools including Postman, Cypress, Selenium and JMeter.

All test data should be synthetic. Never include real passwords, customer information, API tokens or private company data in this repository.
