# Security test plan – money movement APIs

Use two fictional test users and accounts. Test only against the explicitly permitted demo environment.

| ID | Check | Expected result |
|---|---|---|
| SEC-01 | User A changes account ID to access User B account | Denied; no data disclosed |
| SEC-02 | User A requests User B transaction history | Denied |
| SEC-03 | User A submits transfer from User B source account | Rejected; no debit |
| SEC-04 | Replay same transfer reference/idempotency key | No second debit or credit |
| SEC-05 | Zero, negative, extreme or malformed amounts | Safely rejected |
| SEC-06 | Missing/unexpected input fields | Safely rejected; no stack trace |
| SEC-07 | Inspect authorization error | No secrets or internal details |
| SEC-08 | Disconnect after submission, then check status | One final state; no duplicate on retry |

Enforce authentication and object-level authorization on every resource. Derive ownership from authenticated identity, not client input. Validate amount, fee, balance and tier limit server-side. Use idempotency keys and atomic ledger updates. Rate-limit PIN attempts and enforce the 24-hour lock. Never log passwords, PINs or access tokens.

No vulnerabilities are claimed here. Add findings only after execution, with evidence, impact and reproduction steps.