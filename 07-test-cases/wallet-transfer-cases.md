# Wallet transfer test cases

| ID | Scenario | Expected result |
|---|---|---|
| WT-01 | Valid ₦100 transfer, sufficient funds, confirmed beneficiary and valid PIN | Succeeds; amount and ₦25 fee debited once; beneficiary credited ₦100 |
| WT-02 | Tier 3 transfer of ₦1,000,000 with sufficient funds | Succeeds if all other rules pass; correct fee |
| WT-03 | Amount ₦99.99 | Rejected below minimum |
| WT-04 | Amount ₦1,000,000.01 | Rejected above maximum |
| WT-05 | Transfer ₦5,000 | ₦25 fee applied |
| WT-06 | Transfer ₦5,000.01 | ₦50 fee applied |
| WT-07 | Balance covers amount but not fee | Rejected; no debit |
| WT-08 | Tier 1 used ₦49,900 today; attempts ₦200 | Rejected; daily amount limit exceeded |
| WT-09 | Three incorrect PIN attempts | Transfer capability locked for 24 hours |
| WT-10 | Bank request times out | Pending; later status check resolves without duplicate debit |
| WT-11 | Bank returns Failed after debit | Funds returned; ledger and balance reconcile |
| WT-12 | Same request submitted twice with same idempotency key | Only one transfer and one debit/credit pair |
| WT-13 | Own wallet selected as beneficiary | Rejected; no funds move |
| WT-14 | Beneficiary not confirmed | Submission blocked |
| WT-15 | Insufficient balance for amount plus fee | Rejected; balance unchanged |

These are designed cases, not evidence of execution. Add actual result, status, tester, date and evidence for each run.