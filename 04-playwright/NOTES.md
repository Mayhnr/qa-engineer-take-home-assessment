# Execution notes

- Registration data is generated uniquely for each run.
- The wrong-password test requires a pre-created demo account. Update the placeholder username to that account or create a fixture before execution.
- The account-opening and transfer scenarios depend on ParaBank demo state and may need selector adjustments after inspection.
- The transfer test currently verifies the confirmation view, not ledger-level before/after balances. Add API-backed balance assertions before treating the requirement as fully satisfied.
- Run the suite locally and commit genuine screenshots / HTML report. Authored code is not proof of execution.
