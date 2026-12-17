# @iris-credit/iris-sdk

## 0.5.5

### Patch Changes

- Updated dependencies [[`126d412`](https://github.com/iris-credit/iris-sdks/commit/126d4127b89d15e260811a035a3cc261bbc87cf3)]:
  - @iris-credit/core-sdk@0.11.0

## 0.5.4

### Patch Changes

- Updated dependencies [[`47aa130`](https://github.com/iris-credit/iris-sdks/commit/47aa13002f78237c5feb3640479fd3ec73b8ec3c)]:
  - @iris-credit/core-sdk@0.10.0

## 0.5.3

### Patch Changes

- Updated dependencies [[`33b79b5`](https://github.com/iris-credit/iris-sdks/commit/33b79b52443c2ee9f1fbdb3d430bb46ad1e1b370)]:
  - @iris-credit/core-sdk@0.9.0

## 0.5.2

### Patch Changes

- Updated dependencies [[`7082435`](https://github.com/iris-credit/iris-sdks/commit/7082435dad2a2ef8b64759a8821152377a518ede), [`85b589c`](https://github.com/iris-credit/iris-sdks/commit/85b589c055726a596d41e7e58668833128a237f6)]:
  - @iris-credit/core-sdk@0.8.0

## 0.5.1

### Patch Changes

- Updated dependencies [[`92fdd05`](https://github.com/iris-credit/iris-sdks/commit/92fdd050f3c8054d7d436082c162f816dc76e0e8)]:
  - @iris-credit/core-sdk@0.7.0

## 0.5.0

### Minor Changes

- [#149](https://github.com/iris-credit/iris-sdks/pull/149) [`22c401a`](https://github.com/iris-credit/iris-sdks/commit/22c401afd34e2113736e353c4142f78b70fce229) Thanks [@u-zzam](https://github.com/u-zzam)! - Mirror the audited Iris close gates: `repay` and `close` throw `LoanResolvedError` only once the loan is resolved (bond requirement zero and debt, fixed leg and surplus all zero), so a loan whose bond requirement a venue liquidation zeroed with surplus outstanding can still be repaid, as `Iris.repay` allows. `escape` throws `LoanNotResolvedError` until the loan is resolved, matching `Iris.escape`, where it previously checked the bond requirement alone. Error messages and docs reserve resolved for that full condition; a zero bond requirement alone means the solver's bond obligation is over.

- [#143](https://github.com/iris-credit/iris-sdks/pull/143) [`039d7ae`](https://github.com/iris-credit/iris-sdks/commit/039d7ae7114bc28e267ed46fcd65c2ecc32b4dcb) Thanks [@u-zzam](https://github.com/u-zzam)! - Mirror the audited Iris's sequential authorization nonce. `encodeIrisSignatureAuthorization` now requires `nonce` — the signer's current `Iris.nonce(authorizer)` — instead of defaulting to a random value, and `getIrisAuthorizationRequirement` fetches the user's authorization state and nonce through core-sdk's `fetchUser`, so the signable requirement carries the onchain nonce. Only one outstanding signed authorization per account is valid at a time.

- [#145](https://github.com/iris-credit/iris-sdks/pull/145) [`3d0f5e3`](https://github.com/iris-credit/iris-sdks/commit/3d0f5e3a96e45d653f85141d07bbfaec9f951179) Thanks [@u-zzam](https://github.com/u-zzam)! - `iris.withdrawCollateral` throws `IrisCoreErrors.LiquidatableLoan` when `positionData` is liquidatable (past `maturity + overduePeriod`), before sizing the ceiling, matching the contract's new gate instead of surfacing it as a zero ceiling through `UnhealthyCollateralError`.

### Patch Changes

- Updated dependencies [[`43c8c79`](https://github.com/iris-credit/iris-sdks/commit/43c8c793ab0350934175d4c7c36794e797560087), [`1441024`](https://github.com/iris-credit/iris-sdks/commit/144102458f9ccde7de164b44d503a2e6c2ec118d), [`feb94e3`](https://github.com/iris-credit/iris-sdks/commit/feb94e387cf1f1495d9511e29e0430ad5400940c), [`1dacc22`](https://github.com/iris-credit/iris-sdks/commit/1dacc2204b0349ba0cd448af0867a0165eee1f3c), [`cb8e641`](https://github.com/iris-credit/iris-sdks/commit/cb8e6411167a611bc836c7b6bdda88de00d66848), [`3d0f5e3`](https://github.com/iris-credit/iris-sdks/commit/3d0f5e3a96e45d653f85141d07bbfaec9f951179)]:
  - @iris-credit/core-sdk@0.6.0

## 0.4.1

### Patch Changes

- [#148](https://github.com/iris-credit/iris-sdks/pull/148) [`82fab41`](https://github.com/iris-credit/iris-sdks/commit/82fab4118590538fc12e80324fef3d1eaee2aff2) Thanks [@madiha-right](https://github.com/madiha-right)! - Pin the `authorized` operator to the chain's registered `GeneralAdapter1` in
  `encodeIrisSignatureAuthorization`. Previously the encoder embedded any caller-supplied
  `authorized` address into the Iris `Authorization` EIP-712 payload, so a direct caller could be
  walked through signing an authorization that grants an arbitrary address operator rights over the
  signer's Iris positions. It now throws `UnsupportedAuthorizationOperatorError` up front — matching
  `getIrisAuthorizationAction`, which already rejected such a signature at bundler-encoding time —
  for grant and revocation payloads alike.

## 0.4.0

### Minor Changes

- [#142](https://github.com/iris-credit/iris-sdks/pull/142) [`89bb10b`](https://github.com/iris-credit/iris-sdks/commit/89bb10b00166ff65ecd41dc8162b3899f9be95c5) Thanks [@madiha-right](https://github.com/madiha-right)! - Expose the EIP-712 payload of every signature `Requirement` as `action.typedData`, so integrators can inspect or display the exact typed data before it is signed by the built-in `Requirement.sign(client, userAddress)`.

  Each signable requirement action — ERC-2612 permit (`PermitAction`), Permit2 AllowanceTransfer (`Permit2Action`), and Iris authorization (`AuthorizationAction`) — now carries a deep-frozen `typedData` field holding the exact viem `TypedDataDefinition` that `sign()` signs. On the `Requirement` returned by the requirement helpers the field is typed as required (`RequirementTypedData`); it stays optional on the standalone action interfaces so hand-built action metadata need not supply it.

  **Breaking:** because the permit and authorization payloads embed the owner and are now built when the requirement is created, `encodeErc20Permit` and `encodeIrisSignatureAuthorization` take a new required `owner` parameter (and `getGeneralAdapterRequirementsPermit` forwards it). Their `sign()` now rejects a `userAddress` that differs from `owner` with `AddressMismatchError`. The entity and requirement helpers already supply the owner, so high-level flows are unaffected.

## 0.3.9

### Patch Changes

- [#140](https://github.com/iris-credit/iris-sdks/pull/140) [`c41e388`](https://github.com/iris-credit/iris-sdks/commit/c41e38860892debcf870fd3195dc182df0323285) Thanks [@madiha-right](https://github.com/madiha-right)! - Throw `UnsupportedVenueIrmError` when a Morpho Blue venue is asked to quote a rate for, or project positive debt on, an interest-rate model the SDK cannot model offline — instead of charging it at a zero rate, which understated debt and overstated free collateral.

  `IMorphoBlueMarket` now carries the market's `irm`, so the venue tells an idle market (zero IRM, no interest) apart from a nonzero model it has no `rateAtTarget` for. Exactly interest-free accruals are preserved: idle markets, same-timestamp snapshots, and debt-free markets still accrue without throwing.

- Updated dependencies [[`c41e388`](https://github.com/iris-credit/iris-sdks/commit/c41e38860892debcf870fd3195dc182df0323285)]:
  - @iris-credit/core-sdk@0.5.0

## 0.3.8

### Patch Changes

- [#128](https://github.com/iris-credit/iris-sdks/pull/128) [`38fb7a6`](https://github.com/iris-credit/iris-sdks/commit/38fb7a681caee0166feadd7f2b2285ca78a15ac5) Thanks [@madiha-right](https://github.com/madiha-right)! - Mark the `getIrisAuthorizationRequirement` parameter object and the
  `SelectedRequirementSignatures` slots `readonly`, so consumers cannot mutate a
  requirement input or a selected signature set in place.

## 0.3.7

### Patch Changes

- [#126](https://github.com/iris-credit/iris-sdks/pull/126) [`4c3db35`](https://github.com/iris-credit/iris-sdks/commit/4c3db3515e173cc80d6e1f7b2943dd867722aaea) Thanks [@madiha-right](https://github.com/madiha-right)! - `encodeIrisSignatureAuthorization` now rejects an invalid caller-supplied `deadline` before signing. A non-positive, out-of-`uint256`, or already-expired deadline previously walked the user through a wallet EIP-712 prompt for an authorization Iris would reject with `SignatureExpired`. Adds the `InputExceedsMaxError` and `ExpiredDeadlineError` error classes.

## 0.3.6

### Patch Changes

- [#122](https://github.com/iris-credit/iris-sdks/pull/122) [`4b48045`](https://github.com/iris-credit/iris-sdks/commit/4b4804505fcf12ab584d021781528ca6220a80d8) Thanks [@madiha-right](https://github.com/madiha-right)! - Route the action- and requirement-layer chain checks through the shared `validateChainId` helper instead of inlining the `ChainIdMismatchError` guard at each call site. Pure internal maintenance: the thrown error class and arguments are unchanged.

- Updated dependencies [[`afa90e9`](https://github.com/iris-credit/iris-sdks/commit/afa90e9a0cfa9b66f0dd8211020aae6c9dff5403)]:
  - @iris-credit/core-sdk@0.4.1

## 0.3.5

### Patch Changes

- [#114](https://github.com/iris-credit/iris-sdks/pull/114) [`737bd07`](https://github.com/iris-credit/iris-sdks/commit/737bd078a76f839d0d6f71c947478662e6d3c088) Thanks [@u-zzam](https://github.com/u-zzam)! - `irisTake` no longer freezes the caller's `Quote` in place: the quote is copied into the returned `action.args` before the transaction is deep-frozen.

## 0.3.4

### Patch Changes

- [#112](https://github.com/iris-credit/iris-sdks/pull/112) [`1b33d21`](https://github.com/iris-credit/iris-sdks/commit/1b33d21b80baa6db1db5df28427afb21c7bdb313) Thanks [@madiha-right](https://github.com/madiha-right)! - Mirror iris-core's refinance liquidatable gate: `AccrualPosition.refinance` now throws the new `IrisCoreErrors.LiquidatableLoan` once the loan is past `maturity + overduePeriod` at the accrual timestamp — the contract rejects the call the same way, and the error joins the vendored `irisAbi`. `Iris.refinance` inherits the rejection through the replay, evaluated at the 2h projected accrual timestamp like every other precondition.

- Updated dependencies [[`1b33d21`](https://github.com/iris-credit/iris-sdks/commit/1b33d21b80baa6db1db5df28427afb21c7bdb313)]:
  - @iris-credit/core-sdk@0.4.0

## 0.3.3

### Patch Changes

- [#110](https://github.com/iris-credit/iris-sdks/pull/110) [`b668b5c`](https://github.com/iris-credit/iris-sdks/commit/b668b5c7a79b5b5c8a0ef91c04e9516c36b415be) Thanks [@madiha-right](https://github.com/madiha-right)! - Fund `repay` and `close` with one unit of rounding headroom (`REPAY_ROUNDING_HEADROOM`) on top of the 2h projection. Before maturity the settled fixed leg is two separately floored terms — accrued to the settlement timestamp, residual from there to maturity — whose exact sum does not depend on that timestamp, so the projection re-rounds the split rather than bounding it and the contract's figure at the mined block could sit one unit above the funding, reverting the pull with `ERC20: transfer amount exceeds balance` out of `GeneralAdapter1`. The sweep returns the unit.

## 0.3.2

### Patch Changes

- [#108](https://github.com/iris-credit/iris-sdks/pull/108) [`139465a`](https://github.com/iris-credit/iris-sdks/commit/139465a12b37c75252195b72b423a4821dfa9686) Thanks [@u-zzam](https://github.com/u-zzam)! - Gate the ERC-2612 simple-permit path on `SIMPLE_PERMIT_TOKENS` — a per-chain allowlist of tokens whose permit is verified against the live deployment, recording the EIP-712 domain version each one signs: USDC, cbBTC, and stETH (`"2"`) and wstETH (`"1"`), each checked against its onchain `DOMAIN_SEPARATOR()`. `getPermitTypedData` takes its domain `version` from the allowlist, so cbBTC now signs version `"2"` and settles instead of reverting, and an unverified token routes to Permit2 without even a nonce probe instead of signing a guessed domain. `VNet` omits cbBTC: FiatTokenV2_1 computes its domain separator once at initialization, so on a fork it still verifies against mainnet's chain id.

- Updated dependencies [[`139465a`](https://github.com/iris-credit/iris-sdks/commit/139465a12b37c75252195b72b423a4821dfa9686)]:
  - @iris-credit/core-sdk@0.3.1

## 0.3.1

### Patch Changes

- Updated dependencies [[`4477595`](https://github.com/iris-credit/iris-sdks/commit/4477595f7ba4ee56632cb3fac08323782e591fa4)]:
  - @iris-credit/core-sdk@0.3.0

## 0.3.0

### Minor Changes

- [#103](https://github.com/iris-credit/iris-sdks/pull/103) [`0d7e728`](https://github.com/iris-credit/iris-sdks/commit/0d7e728e44496b82d6e8d1ac0c018856cc3100e6) Thanks [@u-zzam](https://github.com/u-zzam)! - Add the `close` flow and the `irisClose` action: repay an Iris loan and recover its collateral in one bundle. `Iris.repay` resolves the loan but leaves the collateral on the venue, so the bundle repays first — clearing the bond requirement `Iris.escape` checks — then exits the venue position to the receiver. The exit runs on `escape` rather than `withdrawCollateral` so it takes the venue balance as it stands at execution, instead of an amount a rebase can invalidate. Unlike the permissionless `repay`, `userAddress` must be the loan's borrower: `GeneralAdapter1.irisEscape` pins them as the bundle initiator.

## 0.2.1

### Patch Changes

- [#101](https://github.com/iris-credit/iris-sdks/pull/101) [`ffc47db`](https://github.com/iris-credit/iris-sdks/commit/ffc47dba6ef52f6e72f6f501adcde991e4f49613) Thanks [@u-zzam](https://github.com/u-zzam)! - Include the new venue's `lastUpdate` in the refinance flow's accrual floor: the migration replay accrues the target venue too, so fetching it from a chain whose clock leads the local one by more than the 2h buffer (e.g. a time-warped devnet fork) no longer throws `InvalidInterestAccrual` before the tx is built.

## 0.2.0

### Minor Changes

- [#99](https://github.com/iris-credit/iris-sdks/pull/99) [`719d1f8`](https://github.com/iris-credit/iris-sdks/commit/719d1f84bb1399e6da221d51a8a379e59361c0d3) Thanks [@u-zzam](https://github.com/u-zzam)! - Validate the quote's health in the take flow: `take` now requires a pre-fetched `venueData` and rejects a quote whose debt exceeds the venue's max borrow for its collateral, capped by the venue LLTV minus `DEFAULT_LLTV_BUFFER` (`VenueMismatchError` / `IrisCoreErrors.UnknownVenuePrice` / `UnhealthyDebtError`). On Morpho Blue the max borrow LTV is the LLTV itself, so an uncapped take could open one accrual away from venue liquidation. Breaking: `getVenueData` now takes the venue-identifying fields directly — `{ pod?, venueId, collateralToken, debtToken, data }`, `pod` defaulting to the pod-less zero-address view, the shape a solver-signed `Quote` satisfies directly — replacing the `{ loanData, venueId, data }` form.

### Patch Changes

- Updated dependencies [[`bd09373`](https://github.com/iris-credit/iris-sdks/commit/bd0937332eb36f0e4aa9cd46570ab8d2471a0292), [`5fced83`](https://github.com/iris-credit/iris-sdks/commit/5fced835747c19d4367b8855afc9aa9616935fbd)]:
  - @iris-credit/iris-ts@0.1.1
  - @iris-credit/core-sdk@0.2.0

## 0.1.0

### Minor Changes

- [#73](https://github.com/iris-credit/iris-sdks/pull/73) [`e345dcf`](https://github.com/iris-credit/iris-sdks/commit/e345dcf6a1d3a266ca523f2c74054c780a62eb86) Thanks [@u-zzam](https://github.com/u-zzam)! - First versioned release of the Iris SDKs. Replaces the throwaway `0.0.<run>` publishing scheme with Changesets-based semantic versioning: per-package versions, changelogs, git tags, and GitHub releases.

### Patch Changes

- Updated dependencies [[`e345dcf`](https://github.com/iris-credit/iris-sdks/commit/e345dcf6a1d3a266ca523f2c74054c780a62eb86)]:
  - @iris-credit/core-sdk@0.1.0
  - @iris-credit/iris-ts@0.1.0
