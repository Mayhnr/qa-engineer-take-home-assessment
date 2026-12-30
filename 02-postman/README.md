# Section 2 — Postman API tests

Import collection.json and environment.json into Postman. The requests use the published ParaBank OpenAPI contract: login is GET /login/{username}/{password}; customer accounts are GET /customers/{customerId}/accounts; account and transaction lookups use their documented paths; transfer is POST /transfer with fromAccountId, toAccountId and amount query parameters.

Run the first two requests in order to populate customerId, accountId, fromAccountId and toAccountId. The transfer test requires at least two accounts and a source balance above the transfer amount. The final request checks the source balance change.

The negative folder contains zero, negative, nonnumeric, missing-amount, nonexistent-account and insufficient-funds scenarios. Run them individually and record the actual status/body and whether the balance remained unchanged. The demo API's exact error response may differ by scenario; do not mark a case passed based only on receiving a response.

The public demo documents john/demo as a sample login. If it is unavailable or has no second account, register/use a dedicated synthetic test customer and update the environment. Do not use a real personal password.

Collection requests include response-time checks (<3 seconds), status/shape checks and variable chaining. **This collection has been authored but not run in this workspace.** Save a Postman Collection Runner screenshot and a completed negative-test result table after your own execution.
