# Section 8 — SQL data validation

The six queries in validation-queries.sql cover:
1. Account balance versus successful ledger entries.
2. Successful transfer debit/credit cardinality.
3. Duplicate successful debit entries for an account/reference.
4. Orphan transaction references, excluding the FND reference.
5. Failed transfers that still have a successful debit.
6. Customer daily transfer amount compared with the tier limit (fees excluded).

## Schema assumptions
The SQL assumes the supplied seed data uses tables named accounts, transactions, transfers and customers, with columns referenced in the script. Confirm these names and the database dialect against the assessment seed file before execution. Adjust date casting and numeric precision syntax where necessary. The query set is a validation starting point, not evidence that the database was queried.

Record the database engine/version, execution date, query output and any anomalies found. Do not report an anomaly unless it appears in the actual query results.
