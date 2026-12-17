# @iris-credit/core-sdk

## 0.11.0

### Minor Changes

- [#174](https://github.com/iris-credit/iris-sdks/pull/174) [`126d412`](https://github.com/iris-credit/iris-sdks/commit/126d4127b89d15e260811a035a3cc261bbc87cf3) Thanks [@u-zzam](https://github.com/u-zzam)! - Add weETH on mainnet: `tokens.weETH` and its Aave V3 and SparkLend reserve tokens, so `getAToken`, `getVToken`, `getSparkLendSpToken`, `getSparkLendVToken` and `fetchVenue` take it as collateral. weETH is not on `SIMPLE_PERMIT_TOKENS`, so it is approved through Permit2.

## 0.10.0

### Minor Changes

- [#171](https://github.com/iris-credit/iris-sdks/pull/171) [`47aa130`](https://github.com/iris-credit/iris-sdks/commit/47aa13002f78237c5feb3640479fd3ec73b8ec3c) Thanks [@madiha-right](https://github.com/madiha-right)! - Add the mainnet Timelock address (`timelock`) and `timelockAbi`.

## 0.9.0

### Minor Changes

- [#169](https://github.com/iris-credit/iris-sdks/pull/169) [`33b79b5`](https://github.com/iris-credit/iris-sdks/commit/33b79b52443c2ee9f1fbdb3d430bb46ad1e1b370) Thanks [@u-zzam](https://github.com/u-zzam)! - Point mainnet at the Iris launch deployment: every Iris contract in `CHAIN_ADDRESSES[ChainId.EthMainnet]` (Iris, both BLMs, the pod implementation, Bundler3, the general adapter and the Aave V3, Morpho Blue and now SparkLend adapters) moves to its new address, and `CHAIN_REGISTRIES[ChainId.EthMainnet]` records the live launch configuration: Aave V3, Morpho Blue and SparkLend as venues 0-2, with SparkLend served by the `0x` payload alongside Aave V3; the Morpho Blue cbBTC/USDC, cbBTC/USDT, WBTC/USDC, WBTC/USDT and wstETH/USDC markets; the `Blm` (the `WhitelistBlm` is deployed but not enabled); and the 90% bond LLTV. The mainnet registry drops wstETH/USDT, which the launch deployment does not enable. Loans, authorizations, allowances and signatures made against the previous mainnet deployment do not carry over.

## 0.8.0

### Minor Changes

- [#167](https://github.com/iris-credit/iris-sdks/pull/167) [`7082435`](https://github.com/iris-credit/iris-sdks/commit/7082435dad2a2ef8b64759a8821152377a518ede) Thanks [@u-zzam](https://github.com/u-zzam)! - `CHAIN_ADDRESSES` gains `sparkLendAdapter`, and `fetchVenue` dispatches it to `fetchSparkLendVenue`. VNet records the adapter the devnet registers as venue 2, and its registry lists `venues.sparkLend`. Mainnet holds the zero address until its adapter is deployed; `fetchVenue` rejects a zero adapter before it dispatches, so the placeholder never matches.

  `MarketData.venue` becomes `MarketData.venues`, the venues whose adapters take the payload. Enablement is per payload, not per venue, so one payload can serve several: the Aave V3 and SparkLend adapters both ignore it, and `0x` serves both. Replace `marketData.venue === name` with `marketData.venues.includes(name)`.

- [#166](https://github.com/iris-credit/iris-sdks/pull/166) [`85b589c`](https://github.com/iris-credit/iris-sdks/commit/85b589c055726a596d41e7e58668833128a237f6) Thanks [@u-zzam](https://github.com/u-zzam)! - Model SparkLend as a venue. `SparkLendVenue`, `SparkLendMath` and `fetchSparkLendVenue` mirror SparkLend's Aave V3.0 core bit for bit: token balances, mints and burns round half up, the variable borrow index compounds with the v3.0 binomial approximation, and the borrow and supply bounds follow its cap checks, with no virtual accounting. `sparkLendPoolAbi`, the `sparkLendPool` and `sparkLendOracle` addresses and `getSparkLendSpToken`/`getSparkLendVToken` come with it. `fetchSparkLendVenue` throws `SparkLendStableBorrowingError` for a reserve with stable-rate borrowing enabled, since the math leaves stable debt out.

  `VenueName` gains `sparkLend`. Code that handles `VenueName` exhaustively, such as a `switch` or a `Record<VenueName, …>`, needs a SparkLend case.

## 0.7.0

### Minor Changes

- [#164](https://github.com/iris-credit/iris-sdks/pull/164) [`92fdd05`](https://github.com/iris-credit/iris-sdks/commit/92fdd050f3c8054d7d436082c162f816dc76e0e8) Thanks [@u-zzam](https://github.com/u-zzam)! - Drop the dead block explorer URL from the VNet (chain 9991) metadata: the devnet is now a self-hosted anvil mainnet fork with no explorer, and the previous URL no longer resolved. `ChainMetadata.explorerUrl` is now optional and omitted for a chain without an explorer, and `ChainUtils.getExplorerUrl`, `getExplorerAddressUrl` and `getExplorerTransactionUrl` return `string | undefined`, returning `undefined` for such a chain instead of a link that 404s. Callers that used the result as a `string` must handle `undefined`, e.g. by rendering plain text.

## 0.6.1

### Patch Changes

- [#158](https://github.com/iris-credit/iris-sdks/pull/158) [`ec10c21`](https://github.com/iris-credit/iris-sdks/commit/ec10c2139d9db01b6055b4e8d6a9b75f5fcb9931) Thanks [@u-zzam](https://github.com/u-zzam)! - Require `@iris-credit/iris-ts` ^0.1.1 as the peer dependency. The registry helpers import `isHexEqual`, which 0.1.0 does not export, so a consumer that pinned 0.1.0 crashed at module link time without any install-time warning.

## 0.6.0

### Minor Changes

- [#144](https://github.com/iris-credit/iris-sdks/pull/144) [`43c8c79`](https://github.com/iris-credit/iris-sdks/commit/43c8c793ab0350934175d4c7c36794e797560087) Thanks [@u-zzam](https://github.com/u-zzam)! - Mirror the revised Iris bond semantics: the bond requirement is a withdrawal floor, not a liquidation trigger. `PositionUtils.isHealthyBond` (and `AccrualPosition.isHealthyBond`) no longer reports a bond below its requirement as unhealthy — bond liquidation opens only on drawdown, so `getBondLiquidationSeizedAmount` / `seizableBond` return zero for such a bond. `AccrualPosition.withdrawBond` now enforces the floor explicitly, matching `Iris.withdrawBond`'s `bond >= bondRequirement && healthy` check; `getWithdrawableBond` already did and is unchanged. `AccrualPosition.liquidateBond` no longer zeroes the position's collateral: after a bond liquidation it stays tracked as the borrower's, recoverable with `withdrawCollateral` or `escape`.

- [#143](https://github.com/iris-credit/iris-sdks/pull/143) [`1441024`](https://github.com/iris-credit/iris-sdks/commit/144102458f9ccde7de164b44d503a2e6c2ec118d) Thanks [@u-zzam](https://github.com/u-zzam)! - Sync `irisAbi` with the audited Iris contract. `isNonceUsed(authorizer, nonce)` is renamed to `isQuoteNonceUsed(solver, nonce)` and now covers quote nonces only; the new `nonce(authorizer)` view exposes the sequential authorization nonce that `setAuthorizationWithSig` requires; `take` emits the new `SetQuoteNonce(caller, solver, nonce)` event, leaving `SetNonce` to authorizations; and `Rebase` carries `newFixedLeg` and `newBond` right after `newDebt`. Accordingly, `fetchIsNonceUsed(authorizer, …)` is renamed to `fetchIsQuoteNonceUsed(solver, …)`.

  `fetchUser` now also reads `nonce(address)` alongside `isAuthorized`, and `User` carries the result as `nonce` — the user's next Iris authorization nonce. `Authorization.nonce` is sequential: sign exactly the onchain `Iris.nonce(authorizer)` value.

- [#146](https://github.com/iris-credit/iris-sdks/pull/146) [`feb94e3`](https://github.com/iris-credit/iris-sdks/commit/feb94e387cf1f1495d9511e29e0430ad5400940c) Thanks [@u-zzam](https://github.com/u-zzam)! - Mirror Iris's rebase netting in `PositionUtils.getRebasedPosition`: repayment a venue liquidation retires over the principal is floating interest the borrower's collateral paid, so it now nets against the fixed leg and the excess is slashed from the bond to the borrower's claimable. The borrower is credited at most the value of the collateral they lost (repayment a seized surplus funded is not netted); the rebase that zeroes the bond requirement nets like any other, a wipe included, while a loan whose bond requirement is already zero nets nothing; and a slash that exhausts the bond zeroes the bond requirement and forfeits the surplus. A rebase now zeroes the bond requirement once the venue debt is fully retired, whatever collateral remains, no longer only on an emptied venue position. Live venue collateral above the tracked collateral and surplus (a direct venue supply) is tracked as the borrower's collateral. The input now takes `bond` and `fixedLeg`, and the result carries the rebased `bond` and `fixedLeg` alongside `bondSlashed`. `AccrualPosition.rebase` (and `repay`/`liquidate` through it) settles on the netted legs.

- [#154](https://github.com/iris-credit/iris-sdks/pull/154) [`1dacc22`](https://github.com/iris-credit/iris-sdks/commit/1dacc2204b0349ba0cd448af0867a0165eee1f3c) Thanks [@u-zzam](https://github.com/u-zzam)! - Rename `IrisCoreErrors.LoanResolved` to `IrisCoreErrors.UnbondedLoan`. `AccrualPosition.refinance` throws it when the bond requirement is zero (Iris's `ZeroAmount`), which ends the solver's bond obligation but does not resolve the loan: a loan is resolved once the bond requirement, debt, fixed leg and surplus are all zero, as `Iris.escape` requires and iris-sdk's `LoanResolvedError` reports.

- [#145](https://github.com/iris-credit/iris-sdks/pull/145) [`3d0f5e3`](https://github.com/iris-credit/iris-sdks/commit/3d0f5e3a96e45d653f85141d07bbfaec9f951179) Thanks [@u-zzam](https://github.com/u-zzam)! - Mirror the reworked `Iris.withdrawCollateral` check. `PositionUtils.getRequiredCollateralValue` now reserves the debt plus the projected liquidation exposure, `max(fixedLeg + residual, floatingLeg - bond)`, instead of `debt + fixedLeg + residual`, and takes the position's `floatingLeg` and `bond`; `isHealthy` and `getWithdrawableCollateral` (and the `AccrualPosition` getters over them) follow. `getWithdrawableCollateral` returns `0n` once the loan is liquidatable, and `AccrualPosition.withdrawCollateral` throws `IrisCoreErrors.LiquidatableLoan`, as Iris now rejects withdrawals past `maturity + overduePeriod`.

### Patch Changes

- [#153](https://github.com/iris-credit/iris-sdks/pull/153) [`cb8e641`](https://github.com/iris-credit/iris-sdks/commit/cb8e6411167a611bc836c7b6bdda88de00d66848) Thanks [@u-zzam](https://github.com/u-zzam)! - Point the VNet (chain 9991) address registry at the redeployed audited core: `iris`, `blm`, `whitelistBlm` and `bundler3.generalAdapter1` move to the 2026-09-29 deployment (blocks 25,647,287 to 25,647,302). `podImpl`, both venue adapters and `bundler3` are unchanged.

## 0.5.0

### Minor Changes

- [#140](https://github.com/iris-credit/iris-sdks/pull/140) [`c41e388`](https://github.com/iris-credit/iris-sdks/commit/c41e38860892debcf870fd3195dc182df0323285) Thanks [@madiha-right](https://github.com/madiha-right)! - Throw `UnsupportedVenueIrmError` when a Morpho Blue venue is asked to quote a rate for, or project positive debt on, an interest-rate model the SDK cannot model offline — instead of charging it at a zero rate, which understated debt and overstated free collateral.

  `IMorphoBlueMarket` now carries the market's `irm`, so the venue tells an idle market (zero IRM, no interest) apart from a nonzero model it has no `rateAtTarget` for. Exactly interest-free accruals are preserved: idle markets, same-timestamp snapshots, and debt-free markets still accrue without throwing.

## 0.4.3

### Patch Changes

- [#137](https://github.com/iris-credit/iris-sdks/pull/137) [`fa1acc5`](https://github.com/iris-credit/iris-sdks/commit/fa1acc57d725372b19cd34dbe496ceb9960b6f66) Thanks [@u-zzam](https://github.com/u-zzam)! - Add Morpho Blue's events (`AccrueInterest`, `Borrow`, `CreateMarket`, `EnableIrm`, `EnableLltv`, `FlashLoan`, `IncrementNonce`, `Liquidate`, `Repay`, `SetAuthorization`, `SetFee`, `SetFeeRecipient`, `SetOwner`, `Supply`, `SupplyCollateral`, `Withdraw`, `WithdrawCollateral`) to `morphoBlueAbi`, which previously carried only the interface's functions. Consumers can now decode and subscribe to Morpho events without declaring them inline.

## 0.4.2

### Patch Changes

- [#136](https://github.com/iris-credit/iris-sdks/pull/136) [`a5151d0`](https://github.com/iris-credit/iris-sdks/commit/a5151d0b63b1978d154276d38fc1b5aa529c4fb5) Thanks [@madiha-right](https://github.com/madiha-right)! - Stop `AccrualPosition.supplyBond` from mutating the position it is called on. The top-up is now applied only to the returned position, matching every other projection, so a caller-owned snapshot shared across concurrent previews is no longer corrupted by a bond top-up that is never submitted.

## 0.4.1

### Patch Changes

- [#123](https://github.com/iris-credit/iris-sdks/pull/123) [`afa90e9`](https://github.com/iris-credit/iris-sdks/commit/afa90e9a0cfa9b66f0dd8211020aae6c9dff5403) Thanks [@madiha-right](https://github.com/madiha-right)! - `getPermit2TransferFromTypedData` no longer truncates the permitted amount to `MAX_UINT_160`. Permit2's `TokenPermissions.amount` is a `uint256`, so the clamp silently lowered any signature-transfer request above `2^160 - 1` and produced typed data that did not match the caller's intent. The clamp is now `MAX_UINT_256`.

## 0.4.0

### Minor Changes

- [#112](https://github.com/iris-credit/iris-sdks/pull/112) [`1b33d21`](https://github.com/iris-credit/iris-sdks/commit/1b33d21b80baa6db1db5df28427afb21c7bdb313) Thanks [@madiha-right](https://github.com/madiha-right)! - Mirror iris-core's refinance liquidatable gate: `AccrualPosition.refinance` now throws the new `IrisCoreErrors.LiquidatableLoan` once the loan is past `maturity + overduePeriod` at the accrual timestamp — the contract rejects the call the same way, and the error joins the vendored `irisAbi`. `Iris.refinance` inherits the rejection through the replay, evaluated at the 2h projected accrual timestamp like every other precondition.

## 0.3.1

### Patch Changes

- [#108](https://github.com/iris-credit/iris-sdks/pull/108) [`139465a`](https://github.com/iris-credit/iris-sdks/commit/139465a12b37c75252195b72b423a4821dfa9686) Thanks [@u-zzam](https://github.com/u-zzam)! - Gate the ERC-2612 simple-permit path on `SIMPLE_PERMIT_TOKENS` — a per-chain allowlist of tokens whose permit is verified against the live deployment, recording the EIP-712 domain version each one signs: USDC, cbBTC, and stETH (`"2"`) and wstETH (`"1"`), each checked against its onchain `DOMAIN_SEPARATOR()`. `getPermitTypedData` takes its domain `version` from the allowlist, so cbBTC now signs version `"2"` and settles instead of reverting, and an unverified token routes to Permit2 without even a nonce probe instead of signing a guessed domain. `VNet` omits cbBTC: FiatTokenV2_1 computes its domain separator once at initialization, so on a fork it still verifies against mainnet's chain id.

## 0.3.0

### Minor Changes

- [#104](https://github.com/iris-credit/iris-sdks/pull/104) [`4477595`](https://github.com/iris-credit/iris-sdks/commit/4477595f7ba4ee56632cb3fac08323782e591fa4) Thanks [@madiha-right](https://github.com/madiha-right)! - `CHAIN_REGISTRIES.marketDatas` keys entries by their enabled hash — `keccak256(data)`, i.e. the Morpho market id for Morpho Blue payloads — typed `Record<Hex, MarketData>`, so a hash observed onchain indexes its preimage directly; the pair-named payload consts are gone and each chain record inlines its own payloads. A new `getMarketData(chainId, dataHash)` helper returns the entry for a runtime-typed hash — direct `marketDatas` indexing keeps exact literal keys — and throws the new `UnknownDataHashError` when the hash is not recorded. Breaking: the previous human labels (e.g. `"morphoBlue:cbBTC/USDC"`) no longer key `marketDatas`.

## 0.2.0

### Minor Changes

- [#99](https://github.com/iris-credit/iris-sdks/pull/99) [`5fced83`](https://github.com/iris-credit/iris-sdks/commit/5fced835747c19d4367b8855afc9aa9616935fbd) Thanks [@u-zzam](https://github.com/u-zzam)! - `Venue.getMaxBorrowAmount` takes a `MaxBorrowOptions` object — `(collateral, { maxLtv?, timestamp? }?)` — with a new optional `maxLtv` (scaled by WAD) to measure the bound at, defaulting to — and capped by — the venue's max borrow LTV, so a caller can tighten the limit (e.g. the take flow's buffered venue LLTV) but never exceed the venue's own. Breaking: `timestamp` moved from the second positional parameter into the options object.

### Patch Changes

- Updated dependencies [[`bd09373`](https://github.com/iris-credit/iris-sdks/commit/bd0937332eb36f0e4aa9cd46570ab8d2471a0292)]:
  - @iris-credit/iris-ts@0.1.1

## 0.1.4

### Patch Changes

- [#95](https://github.com/iris-credit/iris-sdks/pull/95) [`9f2f7a9`](https://github.com/iris-credit/iris-sdks/commit/9f2f7a9b7ab3d26eb821ea5fefdd7028874e10cc) Thanks [@u-zzam](https://github.com/u-zzam)! - Add `Venue.borrowApy` — the venue's current borrow-side APY as the venue itself quotes it (scaled by WAD). Aave V3 compounds the debt reserve's `currentVariableBorrowRate` per second over a year in exact integer math (the Aave app's `variableBorrowAPY` — the new `AaveV3Math.rateToApy`, backed by the new `rayPow`/`rayToWad`); Morpho Blue compounds the Adaptive Curve IRM's instantaneous rate at the market's utilization continuously (the new `MorphoBlueMath.rateToApy`) — `MorphoBlueVenue.getBorrowApy(timestamp)` projects the rate's adaptation to a later timestamp; markets off the canonical IRM answer 0n, matching their zero-rate accrual.

- [#98](https://github.com/iris-credit/iris-sdks/pull/98) [`b705cfd`](https://github.com/iris-credit/iris-sdks/commit/b705cfd748a48431ee7002ceec981d92bf592bc2) Thanks [@u-zzam](https://github.com/u-zzam)! - Add `Venue.ltv` — the venue's maximum borrow LTV (scaled by WAD), the limit new debt is validated against: Aave V3 answers the collateral reserve's max LTV (not the venue's `lltv`, Aave's liquidation threshold), Morpho Blue answers the market's LLTV itself.

## 0.1.3

### Patch Changes

- [#93](https://github.com/iris-credit/iris-sdks/pull/93) [`cd698e8`](https://github.com/iris-credit/iris-sdks/commit/cd698e8b3a24fb0d2f87092d83c15b17ae84e70c) Thanks [@u-zzam](https://github.com/u-zzam)! - Add the venue borrow and supply bounds, mirrored with each venue's native validation math:

  - `Venue.getMaxBorrowAmount(collateral, timestamp?)` — the most debt actually borrowable against a given collateral. Aave V3 bounds by the collateral reserve's max LTV at Aave's own oracle prices through the aToken/vToken scaling; Morpho Blue bounds by the LLTV through the borrow-shares round-trip on the accrued market; both are further bounded by `getMaxBorrowCapacity`, so a paused or dry venue answers zero rather than an unexecutable amount.
  - `Venue.getMaxBorrowCapacity(timestamp?)` — the most debt the venue lends regardless of collateral. Aave V3 mirrors `validateBorrow`'s reserve checks (flags, available liquidity, aToken supply, borrow cap headroom); Morpho Blue is the accrued market's idle supply, with an optional target utilization.
  - `Venue.getMaxSupplyCapacity(timestamp?)` — the most collateral the venue accepts supplying. Aave V3 mirrors `validateSupply`'s cap check including the treasury's pending mint (`ReserveLogic._accrueToTreasury`); Morpho Blue is unlimited.

  `fetchVenue` hydrates the Aave reserve observations these need — the packed `configuration` word, oracle `assetPrice`s (via the new `aaveV3Oracle` registry entry) and the token-level supply/liquidity readings carried on the venue, all fired in a single round via the pinned per-chain Aave reserve token registry (`getAToken`/`getVToken`) — and `AaveV3Math` gains the backing primitives (`PERCENTAGE_FACTOR`, `percentMul`, `getATokenMintScaledAmount`), the new `ReserveConfigurationLib` mirrors Aave's `ReserveConfiguration` decoders (`getLtv`/`getDecimals`/`getFlags`/`getReserveFactor`/`getBorrowCap`/`getSupplyCap`), `MorphoBlueMath` gains `toAssetsDown`, and the full `IAaveOracle`/`IAToken`/`IVariableDebtToken` interface ABIs are exported.

## 0.1.2

### Patch Changes

- [#88](https://github.com/iris-credit/iris-sdks/pull/88) [`0c32097`](https://github.com/iris-credit/iris-sdks/commit/0c3209750c809f552b29be60b5a836eb6fd187ab) Thanks [@madiha-right](https://github.com/madiha-right)! - Add `VenueName` (`aaveV3` | `morphoBlue`, matching the chain registries' `venues` keys) and an abstract `Venue.name` discriminant carried by every venue subclass, and tighten the registry types (`venues`, `MarketData.venue`) to it.

## 0.1.1

### Patch Changes

- [#87](https://github.com/iris-credit/iris-sdks/pull/87) [`dfe7d18`](https://github.com/iris-credit/iris-sdks/commit/dfe7d180563712f917b9c28bed6957236b17579a) Thanks [@madiha-right](https://github.com/madiha-right)! - Throw `IrisCoreErrors.ZeroBondRequirement` from `Blm.bondRequirement` when the computed requirement is zero (unconfigured token or dust debt) — such quotes are unsubmittable since `Iris.open` requires a nonzero bond requirement.

## 0.1.0

### Minor Changes

- [#73](https://github.com/iris-credit/iris-sdks/pull/73) [`e345dcf`](https://github.com/iris-credit/iris-sdks/commit/e345dcf6a1d3a266ca523f2c74054c780a62eb86) Thanks [@u-zzam](https://github.com/u-zzam)! - First versioned release of the Iris SDKs. Replaces the throwaway `0.0.<run>` publishing scheme with Changesets-based semantic versioning: per-package versions, changelogs, git tags, and GitHub releases.

### Patch Changes

- Updated dependencies [[`e345dcf`](https://github.com/iris-credit/iris-sdks/commit/e345dcf6a1d3a266ca523f2c74054c780a62eb86)]:
  - @iris-credit/iris-ts@0.1.0
