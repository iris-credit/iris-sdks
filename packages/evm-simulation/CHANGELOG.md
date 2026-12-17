# @iris-credit/evm-simulation

## 0.1.13

### Patch Changes

- Updated dependencies [[`126d412`](https://github.com/iris-credit/iris-sdks/commit/126d4127b89d15e260811a035a3cc261bbc87cf3)]:
  - @iris-credit/core-sdk@0.11.0

## 0.1.12

### Patch Changes

- Updated dependencies [[`47aa130`](https://github.com/iris-credit/iris-sdks/commit/47aa13002f78237c5feb3640479fd3ec73b8ec3c)]:
  - @iris-credit/core-sdk@0.10.0

## 0.1.11

### Patch Changes

- Updated dependencies [[`33b79b5`](https://github.com/iris-credit/iris-sdks/commit/33b79b52443c2ee9f1fbdb3d430bb46ad1e1b370)]:
  - @iris-credit/core-sdk@0.9.0

## 0.1.10

### Patch Changes

- Updated dependencies [[`7082435`](https://github.com/iris-credit/iris-sdks/commit/7082435dad2a2ef8b64759a8821152377a518ede), [`85b589c`](https://github.com/iris-credit/iris-sdks/commit/85b589c055726a596d41e7e58668833128a237f6)]:
  - @iris-credit/core-sdk@0.8.0

## 0.1.9

### Patch Changes

- Updated dependencies [[`92fdd05`](https://github.com/iris-credit/iris-sdks/commit/92fdd050f3c8054d7d436082c162f816dc76e0e8)]:
  - @iris-credit/core-sdk@0.7.0

## 0.1.8

### Patch Changes

- Updated dependencies [[`43c8c79`](https://github.com/iris-credit/iris-sdks/commit/43c8c793ab0350934175d4c7c36794e797560087), [`1441024`](https://github.com/iris-credit/iris-sdks/commit/144102458f9ccde7de164b44d503a2e6c2ec118d), [`feb94e3`](https://github.com/iris-credit/iris-sdks/commit/feb94e387cf1f1495d9511e29e0430ad5400940c), [`1dacc22`](https://github.com/iris-credit/iris-sdks/commit/1dacc2204b0349ba0cd448af0867a0165eee1f3c), [`cb8e641`](https://github.com/iris-credit/iris-sdks/commit/cb8e6411167a611bc836c7b6bdda88de00d66848), [`3d0f5e3`](https://github.com/iris-credit/iris-sdks/commit/3d0f5e3a96e45d653f85141d07bbfaec9f951179)]:
  - @iris-credit/core-sdk@0.6.0

## 0.1.7

### Patch Changes

- Updated dependencies [[`c41e388`](https://github.com/iris-credit/iris-sdks/commit/c41e38860892debcf870fd3195dc182df0323285)]:
  - @iris-credit/core-sdk@0.5.0

## 0.1.6

### Patch Changes

- [#135](https://github.com/iris-credit/iris-sdks/pull/135) [`94e762e`](https://github.com/iris-credit/iris-sdks/commit/94e762eaa9589ccd99a9fa08859a7172eb9b796f) Thanks [@madiha-right](https://github.com/madiha-right)! - Map a node-level viem `ExecutionRevertedError` thrown by `eth_simulateV1` to `SimulationRevertedError` instead of `ExternalServiceError`, so a reverting bundle is never classified as a fallback-eligible service failure.

- Updated dependencies [[`a5151d0`](https://github.com/iris-credit/iris-sdks/commit/a5151d0b63b1978d154276d38fc1b5aa529c4fb5)]:
  - @iris-credit/core-sdk@0.4.2

## 0.1.5

### Patch Changes

- [#131](https://github.com/iris-credit/iris-sdks/pull/131) [`f42005a`](https://github.com/iris-credit/iris-sdks/commit/f42005a142e42b8b4f4d0a792e228b6192758b2f) Thanks [@madiha-right](https://github.com/madiha-right)! - Use core-sdk chain metadata when parsing WETH9 `Deposit` and `Withdrawal` logs:
  accept them only from the chain's registered `wNative` token, and retain legacy
  signature-based parsing on chains core-sdk does not know.

## 0.1.4

### Patch Changes

- [#130](https://github.com/iris-credit/iris-sdks/pull/130) [`29e3983`](https://github.com/iris-credit/iris-sdks/commit/29e398336ee641a8bbbbc4327ff311ef3b9aa33d) Thanks [@madiha-right](https://github.com/madiha-right)! - Normalize the native-ETH sentinel case-insensitively when mapping Tenderly asset changes. A sentinel carried (checksummed or otherwise non-lowercase) in `assetInfo.contractAddress` was previously `getAddress`-checksummed and no longer matched the lowercase `ethAddress` key used by `assertNoBundlerRetention`, so a retained bundler3 native residual could escape the retention gate and return a false-safe simulation. The transfer-log parser and the Tenderly asset-change mapper now share a single `normalizeAssetToken` helper, removing the drift between the two normalization paths.

## 0.1.3

### Patch Changes

- Updated dependencies [[`1b33d21`](https://github.com/iris-credit/iris-sdks/commit/1b33d21b80baa6db1db5df28427afb21c7bdb313)]:
  - @iris-credit/core-sdk@0.4.0

## 0.1.2

### Patch Changes

- Updated dependencies [[`4477595`](https://github.com/iris-credit/iris-sdks/commit/4477595f7ba4ee56632cb3fac08323782e591fa4)]:
  - @iris-credit/core-sdk@0.3.0

## 0.1.1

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
