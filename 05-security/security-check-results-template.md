# Security check execution record

Use two accounts created specifically for this assessment. Do not test against real customer accounts or data. Record only checks actually executed.

| ID | Check | User A / User B setup | Steps / request | Expected result | Actual result | Pass/Fail/Blocked | Evidence |
|---|---|---|---|---|---|---|---|
| SEC-01 | IDOR: read another user's account | | | Access denied; no data disclosed | | Not run | |
| SEC-02 | IDOR: read another user's transactions | | | Access denied; no data disclosed | | Not run | |
| SEC-03 | Transfer from another user's account | | | Request rejected; no balance changes | | Not run | |
| SEC-04 | Duplicate transfer / replay | | | One debit and one credit only | | Not run | |
| SEC-05 | Boundary and unusual amount validation | | | Server validates amount and limits | | Not run | |
| SEC-06 | Invalid types / missing fields | | | Safe 4xx response; no stack trace | | Not run | |
| SEC-07 | Error response information leakage | | | No secrets, tokens or internal details | | Not run | |
| SEC-08 | Client disconnect / retry after transfer | | | Transaction state remains consistent | | Not run | |

## Money API security notes
- Enforce authentication and object-level authorization on every account and transaction request.
- Derive account ownership from the authenticated session, not a client-supplied owner ID.
- Use idempotency keys for transfer creation and persist the key with the transaction result.
- Validate amount, currency, tier limit and available balance on the server in one atomic operation.
- Use decimal/fixed-precision money values; avoid floating-point arithmetic for balances.
- Keep an auditable ledger and reconcile debit/credit entries.
- Avoid exposing credentials, tokens, stack traces or account existence in error responses.

**Status:** This is an execution template and security checklist. All rows remain Not run until personally tested and evidenced.
