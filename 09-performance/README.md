# Section 9 — k6 performance test

The script registers a synthetic user against the k6 practice API, obtains a token, then exercises authenticated list and create operations. It ramps to 10 virtual users, holds for one minute and ramps down; total staged duration is 1 minute 45 seconds. It is not pointed at ParaBank.

## Run
    k6 run wallet-api.js

Optional: set BASE_URL to https://test-api.k6.io before running.

## Metrics to explain after a real run
- **p95 latency:** 95% of measured requests completed at or below this duration; compare it with the 800 ms threshold.
- **Error rate:** proportion of requests that failed the script's checks; target is below 1%.
- **Request rate:** completed requests per second; interpret it alongside latency and errors.
- **Money movement design:** For a real wallet, use isolated staging and synthetic accounts. Exercise authenticated transfers, idempotency/replay, concurrent balance checks and ledger reconciliation with a strict low VU cap. Never load-test a public banking demo.

The script is authored but **not executed here**. Add the actual k6 console output and a short interpretation after running it. Do not invent performance numbers.
