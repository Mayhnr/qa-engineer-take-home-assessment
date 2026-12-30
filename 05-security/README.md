# Section 5 — Security testing

Use two synthetic users created for the exercise. Run the checks only against the assessment's permitted demo environment and only with accounts you control.

For IDOR checks, authenticate as User A and request an account/transaction identifier belonging to User B. Repeat for transfer source-account ownership. A secure result must not disclose User B's data or allow User A to move User B's funds. For duplicate transfer/replay checks, use a small synthetic amount and verify both account balances and transaction history; do not repeatedly submit requests against a public service.

The checklist is in security-test-plan.md and the execution log is in security-check-results-template.md. Record request/response evidence with credentials and tokens removed.

**Execution status:** Checklist and test design are provided. No security check is marked passed or failed until actually executed.
