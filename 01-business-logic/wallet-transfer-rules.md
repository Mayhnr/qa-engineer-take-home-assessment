# Wallet transfer – business rules

- Minimum: ₦100; maximum: ₦1,000,000.
- Daily limits: Tier 1 ₦50,000; Tier 2 ₦200,000; Tier 3 ₦5,000,000.
- Fee: ₦25 for amounts up to and including ₦5,000; ₦50 above ₦5,000.
- Wallet must cover amount plus fee. Beneficiary must be confirmed and a valid 4-digit PIN supplied.
- Three incorrect PIN attempts lock transfer capability for 24 hours.
- Bank timeout means Pending until status is checked again. Failed transfers must return debited funds.
- Self-transfer is not allowed. Repeating an identical request must not double-debit.

Test boundaries ₦100, ₦1,000,000, ₦5,000 and ₦5,000.01. Daily limits count transfer amount, not fees. Clarify daily reset timezone and Pending escalation policy before assuming either.

Main risks: incorrect debit/credit, duplicate processing, race conditions, incorrect fees/limits, and inconsistent Pending/Failed handling.