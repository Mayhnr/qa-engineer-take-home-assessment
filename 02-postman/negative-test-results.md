# Postman negative-test execution results

Complete the Actual result, status and evidence columns after running each request in Postman.

| ID | Input / scenario | Expected behaviour | Actual HTTP status / body | Balance unchanged? | Result | Evidence |
|---|---|---|---|---|---|---|
| API-NEG-01 | Amount = 0 | Reject; no funds move | Not run | Not checked | Not run | |
| API-NEG-02 | Amount = -10 | Reject; no funds move | Not run | Not checked | Not run | |
| API-NEG-03 | Amount = abc | Reject invalid numeric input | Not run | Not checked | Not run | |
| API-NEG-04 | Omit amount | Reject missing required parameter | Not run | Not checked | Not run | |
| API-NEG-05 | Account ID does not exist | Not found / safe error | Not run | Not checked | Not run | |
| API-NEG-06 | Amount exceeds available balance | Reject; source balance unchanged | Not run | Not checked | Not run | |

A response status alone is not enough to pass a negative test. Verify that the response communicates failure and that no unintended balance change or transaction record occurred. The ParaBank demo API may not enforce the wallet-specific limits in Section 1; report that distinction rather than treating the demo as the wallet implementation.
