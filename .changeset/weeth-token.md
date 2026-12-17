---
"@iris-credit/core-sdk": minor
---

Add weETH on mainnet: `tokens.weETH` and its Aave V3 and SparkLend reserve tokens, so `getAToken`, `getVToken`, `getSparkLendSpToken`, `getSparkLendVToken` and `fetchVenue` take it as collateral. weETH is not on `SIMPLE_PERMIT_TOKENS`, so it is approved through Permit2.
