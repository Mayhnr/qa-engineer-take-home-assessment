-- Adjust table/column names and date syntax to match the supplied schema before execution.

-- 1. Compare stored account balances with successful ledger entries.
SELECT a.account_id, a.balance AS stored_balance,
       COALESCE(SUM(CASE WHEN t.status='SUCCESS' AND t.transaction_type='CREDIT' THEN t.amount WHEN t.status='SUCCESS' AND t.transaction_type='DEBIT' THEN -t.amount ELSE 0 END),0) AS ledger_balance
FROM accounts a LEFT JOIN transactions t ON t.account_id=a.account_id
GROUP BY a.account_id,a.balance
HAVING ABS(a.balance-ledger_balance)>0.01;

-- 2. Successful transfers should have exactly one debit and one credit.
SELECT transfer_reference,
       SUM(CASE WHEN transaction_type='DEBIT' THEN 1 ELSE 0 END) AS debit_count,
       SUM(CASE WHEN transaction_type='CREDIT' THEN 1 ELSE 0 END) AS credit_count
FROM transactions WHERE status='SUCCESS' GROUP BY transfer_reference
HAVING debit_count<>1 OR credit_count<>1;

-- 3. Duplicate successful debits by account/reference.
SELECT account_id,transfer_reference,COUNT(*) AS debit_count,SUM(amount) AS total_debited
FROM transactions WHERE transaction_type='DEBIT' AND status='SUCCESS'
GROUP BY account_id,transfer_reference HAVING COUNT(*)>1;

-- 4. Orphan ledger references, excluding FND.
SELECT t.* FROM transactions t LEFT JOIN transfers tr ON tr.transfer_reference=t.transfer_reference
WHERE tr.transfer_reference IS NULL AND t.transfer_reference<>'FND';

-- 5. Failed transfers with a successful debit.
SELECT tr.transfer_reference,tr.status AS transfer_status,t.account_id,t.amount,t.status AS ledger_status
FROM transfers tr JOIN transactions t ON t.transfer_reference=tr.transfer_reference
WHERE tr.status='FAILED' AND t.transaction_type='DEBIT' AND t.status='SUCCESS';

-- 6. Daily tier limit breach (amount only; fees excluded).
SELECT c.customer_id,c.tier,SUM(tr.amount) AS daily_transfer_amount,
       CASE c.tier WHEN 'T1' THEN 50000 WHEN 'T2' THEN 200000 WHEN 'T3' THEN 5000000 END AS daily_limit
FROM customers c JOIN accounts a ON a.customer_id=c.customer_id
JOIN transfers tr ON tr.source_account_id=a.account_id
WHERE tr.status='SUCCESS' AND CAST(tr.created_at AS DATE)=CURRENT_DATE
GROUP BY c.customer_id,c.tier
HAVING SUM(tr.amount)>CASE c.tier WHEN 'T1' THEN 50000 WHEN 'T2' THEN 200000 WHEN 'T3' THEN 5000000 END;