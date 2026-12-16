import type { Address } from "viem";

import { getAddress } from "viem";
import { ChainId } from "./chain.js";
import {
  UnsupportedAaveV3TokenError,
  UnsupportedChainIdError,
  UnsupportedSparkLendTokenError,
} from "./errors.js";

/** Address used to replicate an erc20-behaviour for native token.
 *
 * NB: data might differ from expected onchain native token data
 */
export const NATIVE_ADDRESS = "0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE";

// Permit2 is deployed at the same canonical address on every chain.
const PERMIT2_ADDRESS = "0x000000000022D473030F116dDEE9F6B43aC78BA3";

// Multicall3 is deployed at the same canonical address on nearly every chain
// (multicall3.com); chains where it differs (e.g. zkSync-style) override per-entry.
const MULTICALL3_ADDRESS = "0xcA11bde05977b3631167028862bE2a173976CA11";

// Fields guaranteed on every supported chain. Chain-specific addresses
// (protocol integrations, tokens) vary per chain and are inferred from
// CHAIN_ADDRESSES rather than declared here, so a chain that lacks an
// integration simply omits it — no optional `?` fields to null-check.
interface ChainAddressesBase {
  readonly iris: Address;
  readonly blm: Address;
  readonly podImpl: Address;
  readonly whitelistBlm: Address;
  readonly permit2: Address;
  readonly multicall3: Address;
  // Every evm chain wraps its native token, and `validateNativeAsset` reads this off an
  // unnarrowed chain id, so it is guaranteed rather than inferred per chain.
  readonly wNative: Address;
  readonly bundler3: Readonly<Record<string, Address>>;
  readonly tokens: Readonly<Record<string, Address>>;
}

// Enforces the base shape on every chain while preserving each chain's exact
// addresses (via the `const` type parameter), so `getChainAddresses` returns a
// precise per-chain type instead of widened optionals.
const defineChainAddresses = <const T extends Record<ChainId, ChainAddressesBase>>(
  addresses: T,
): T => addresses;

export const CHAIN_ADDRESSES = defineChainAddresses({
  [ChainId.EthMainnet]: {
    // Iris protocol contracts.
    iris: "0x77310475712D7a127D694B3e9D186d9f4a423bd9",
    blm: "0xB0ffB27D9D7f160d588c669329F807e58aDd4eeF",
    podImpl: "0x31737b24DfE3eb77ee12a6eA764980dE36E03811",
    whitelistBlm: "0xA5eaa1F8124bf8BD66e9E08FfB757B9bf936581a",
    // Iris's owner since block 26_354_479: an OpenZeppelin TimelockController (48h delay).
    timelock: "0x75E7B524FCb597946E60e90A569a443D502a638c",
    permit2: PERMIT2_ADDRESS,
    multicall3: MULTICALL3_ADDRESS,
    wNative: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", // WETH
    bundler3: {
      bundler3: "0x0Da86735035c5ffC94E87D4ECFfbd49cE5952924",
      generalAdapter1: "0x51a068Af81de4cd7D34D99a43ce7FBCfcEF7C49F",
    },
    // Protocol integrations.
    aaveV3Adapter: "0xe6bb75633eeb251c44569fc8cad3916f5F2cEC2A",
    aaveV3Pool: "0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2",
    aaveV3Oracle: "0x54586bE62E3c3580375aE3723C145253060Ca0C2",
    // The Aave V3 adapter deployed again with SparkLend's pool.
    sparkLendAdapter: "0xc3B4fA92abE5522B2cf28Ce2a0a3B388626f9cfD",
    sparkLendPool: "0xC13e21B648A5Ee794902342038FF3aDAB66BE987",
    sparkLendOracle: "0x8105f69D9C41644c6A0803fDA7D03Aa70996cFD9",
    morphoBlueAdapter: "0xD64667D3162c49149cF455780d1e002664232F67",
    morphoBlue: "0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb",
    adaptiveCurveIrm: "0x870aC11D48B15DB9a138Cf899d20F13F79Ba00BC",
    tokens: {
      DAI: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      WBTC: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
      cbBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
      WETH: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
      stETH: "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84",
      wstETH: "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0",
      weETH: "0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee",
    },
  },
  [ChainId.VNet]: {
    // Iris protocol contracts.
    iris: "0x45440Ce3eC49946758288a5B4302FeB105572B30",
    blm: "0xe7BEc20F1fe83fc706ab48DD9A59E7d7713df299",
    podImpl: "0xf8B1Fd75826549DFe0db83deF6d0663C574fa349",
    whitelistBlm: "0x9f1799312fdBf67609A4D318b5fBC30428d11e33",
    permit2: PERMIT2_ADDRESS,
    multicall3: MULTICALL3_ADDRESS,
    wNative: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", // WETH
    bundler3: {
      bundler3: "0x3F9bE653328b2610a4028aFC537F191D4d9c9c24",
      generalAdapter1: "0x0bF401524510A8aCc1A7622B68aFd37012808fbb",
    },
    // Protocol integrations.
    aaveV3Adapter: "0x7f1bFABb584935e97143631A3b19816853F40bD7",
    aaveV3Pool: "0x87870Bca3F3fD6335C3F4ce8392D69350B4fA4E2",
    aaveV3Oracle: "0x54586bE62E3c3580375aE3723C145253060Ca0C2",
    // The Aave V3 adapter deployed again with SparkLend's pool.
    sparkLendAdapter: "0x225a3cf65f2D7Ade3787ee656b3aa0af716E4a0C",
    sparkLendPool: "0xC13e21B648A5Ee794902342038FF3aDAB66BE987",
    sparkLendOracle: "0x8105f69D9C41644c6A0803fDA7D03Aa70996cFD9",
    morphoBlueAdapter: "0x26927E53bbfeE9C3401FFBE838B739dDe08d5Cba",
    morphoBlue: "0xBBBBBbbBBb9cC5e90e3b3Af64bdAF62C37EEFFCb",
    adaptiveCurveIrm: "0x870aC11D48B15DB9a138Cf899d20F13F79Ba00BC",
    tokens: {
      DAI: "0x6B175474E89094C44Da98b954EedeAC495271d0F",
      USDC: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
      USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7",
      WBTC: "0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
      cbBTC: "0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf",
      WETH: "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2",
      stETH: "0xae7ab96520DE3A18E5e111B5EaAb095312D7fE84",
      wstETH: "0x7f39C581F595B53c5cb19bD0b3f8dA6c935E2Ca0",
      weETH: "0xCd5fE23C85820F7B72D0926FC9b05b43E359b7ee",
    },
  },
});

/** Addresses for an unspecified chain; only fields common to every chain are
 * accessible without first narrowing the chain id. */
export type ChainAddresses = (typeof CHAIN_ADDRESSES)[ChainId];

export const getChainAddresses = <T extends ChainId>(chainId: T): (typeof CHAIN_ADDRESSES)[T] => {
  const chainAddresses = CHAIN_ADDRESSES[chainId];
  if (chainAddresses == null) throw new UnsupportedChainIdError(chainId);

  return chainAddresses;
};

/* Per-chain mapping of wrapped tokens to the token they unwrap to (e.g. for unwrap routing).
 *
 * NB: includes rate-based wrappers like wstETH for routing purposes; `fetchToken` intercepts
 * those before treating mapped tokens as constant-rate wrappers.
 */
const unwrappedTokensMapping = {
  [ChainId.EthMainnet]: {
    [CHAIN_ADDRESSES[ChainId.EthMainnet].wNative]: NATIVE_ADDRESS,
    [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.stETH]: NATIVE_ADDRESS,
    [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.wstETH]:
      CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.stETH,
  },
  [ChainId.VNet]: {
    [CHAIN_ADDRESSES[ChainId.VNet].wNative]: NATIVE_ADDRESS,
    [CHAIN_ADDRESSES[ChainId.VNet].tokens.stETH]: NATIVE_ADDRESS,
    [CHAIN_ADDRESSES[ChainId.VNet].tokens.wstETH]: CHAIN_ADDRESSES[ChainId.VNet].tokens.stETH,
  },
} as const satisfies Record<ChainId, Readonly<Record<Address, Address>>>;

/** Returns the token `wrappedToken` unwraps to on `chainId` (any casing), or `undefined` if not
 * registered. */
export const getUnwrappedToken = (wrappedToken: Address, chainId: ChainId) => {
  // Widened lookup: `wrappedToken` is an arbitrary probe (see `fetchToken`), not a known key.
  const mapping: Readonly<Record<Address, Address>> = unwrappedTokensMapping[chainId];
  if (mapping == null) throw new UnsupportedChainIdError(chainId);

  // Normalize casing to match the checksummed mapping keys.
  return mapping[getAddress(wrappedToken)];
};

interface AaveV3Tokens {
  readonly aToken: Address;
  readonly variableDebtToken: Address;
}

const MAINNET_AAVE_V3_TOKENS = {
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.DAI]: {
    aToken: "0x018008bfb33d285247A21d44E50697654f754e63",
    variableDebtToken: "0xcF8d0c70c850859266f5C338b38F9D663181C314",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.USDC]: {
    aToken: "0x98C23E9d8f34FEFb1B7BD6a91B7FF122F4e16F5c",
    variableDebtToken: "0x72E95b8931767C79bA4EeE721354d6E99a61D004",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.USDT]: {
    aToken: "0x23878914EFE38d27C4D67Ab83ed1b93A74D4086a",
    variableDebtToken: "0x6df1C1E379bC5a00a7b4C6e67A203333772f45A8",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.WBTC]: {
    aToken: "0x5Ee5bf7ae06D1Be5997A1A72006FE6C607eC6DE8",
    variableDebtToken: "0x40aAbEf1aa8f0eEc637E0E7d92fbfFB2F26A8b7B",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.cbBTC]: {
    aToken: "0x5c647cE0Ae10658ec44FA4E11A51c96e94efd1Dd",
    variableDebtToken: "0xeB284A70557EFe3591b9e6D9D720040E02c54a4d",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.WETH]: {
    aToken: "0x4d5F47FA6A74757f35C14fD3a6Ef8E3C9BC514E8",
    variableDebtToken: "0xeA51d7853EEFb32b6ee06b1C12E6dcCA88Be0fFE",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.wstETH]: {
    aToken: "0x0B925eD163218f6662a35e0f0371Ac234f9E9371",
    variableDebtToken: "0xC96113eED8cAB59cD8A66813bCB0cEb29F06D2e4",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.weETH]: {
    aToken: "0xBdfa7b7893081B35Fb54027489e2Bc7A38275129",
    variableDebtToken: "0x77ad9BF13a52517AD698D65913e8D381300c8Bf3",
  },
} as const satisfies Readonly<Record<Address, AaveV3Tokens>>;

/* Per-chain mapping of Aave V3 reserve underlyings to their aToken and variable debt
 * token, pinned so `fetchAaveV3Venue` fires every read in a single round instead of
 * resolving the token addresses from `getReserveData` first. */
const aaveV3TokensMapping = {
  [ChainId.EthMainnet]: MAINNET_AAVE_V3_TOKENS,
  [ChainId.VNet]: MAINNET_AAVE_V3_TOKENS,
} as const satisfies Record<ChainId, Readonly<Record<Address, AaveV3Tokens>>>;

const getAaveV3Tokens = (token: Address, chainId: ChainId): AaveV3Tokens => {
  const mapping: Readonly<Record<Address, AaveV3Tokens>> = aaveV3TokensMapping[chainId];
  if (mapping == null) throw new UnsupportedChainIdError(chainId);

  // Normalize casing to match the checksummed mapping keys.
  const tokens = mapping[getAddress(token)];
  if (tokens == null) throw new UnsupportedAaveV3TokenError(token, chainId);

  return tokens;
};

/** Returns the Aave V3 reserve's aToken for `token` on `chainId` (any casing), throwing
 * when the token has no registered reserve. */
export const getAToken = (token: Address, chainId: ChainId) =>
  getAaveV3Tokens(token, chainId).aToken;

/** Returns the Aave V3 reserve's variable debt token for `token` on `chainId` (any
 * casing), throwing when the token has no registered reserve. */
export const getVToken = (token: Address, chainId: ChainId) =>
  getAaveV3Tokens(token, chainId).variableDebtToken;

/** A SparkLend reserve's spToken (its aToken, e.g. spUSDC) and variable debt token. */
interface SparkLendTokens {
  readonly spToken: Address;
  readonly variableDebtToken: Address;
}

const MAINNET_SPARK_LEND_TOKENS = {
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.DAI]: {
    spToken: "0x4DEDf26112B3Ec8eC46e7E31EA5e123490B05B8B",
    variableDebtToken: "0xf705d2B7e92B3F38e6ae7afaDAA2fEE110fE5914",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.USDC]: {
    spToken: "0x377C3bd93f2a2984E1E7bE6A5C22c525eD4A4815",
    variableDebtToken: "0x7B70D04099CB9cfb1Db7B6820baDAfB4C5C70A67",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.USDT]: {
    spToken: "0xe7dF13b8e3d6740fe17CBE928C7334243d86c92f",
    variableDebtToken: "0x529b6158d1D2992E3129F7C69E81a7c677dc3B12",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.WBTC]: {
    spToken: "0x4197ba364AE6698015AE5c1468f54087602715b2",
    variableDebtToken: "0xf6fEe3A8aC8040C3d6d81d9A4a168516Ec9B51D2",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.cbBTC]: {
    spToken: "0xb3973D459df38ae57797811F2A1fd061DA1BC123",
    variableDebtToken: "0x661fE667D2103eb52d3632a3eB2cAbd123F27938",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.WETH]: {
    spToken: "0x59cD1C87501baa753d0B5B5Ab5D8416A45cD71DB",
    variableDebtToken: "0x2e7576042566f8D6990e07A1B61Ad1efd86Ae70d",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.wstETH]: {
    spToken: "0x12B54025C112Aa61fAce2CDB7118740875A566E9",
    variableDebtToken: "0xd5c3E3B566a42A6110513Ac7670C1a86D76E13E6",
  },
  [CHAIN_ADDRESSES[ChainId.EthMainnet].tokens.weETH]: {
    spToken: "0x3CFd5C0D4acAA8Faee335842e4f31159fc76B008",
    variableDebtToken: "0xc2bD6d2fEe70A0A73a33795BdbeE0368AeF5c766",
  },
} as const satisfies Readonly<Record<Address, SparkLendTokens>>;

/* Per-chain mapping of SparkLend reserve underlyings to their spToken and variable debt
 * token, pinned so `fetchSparkLendVenue` fires every read in a single round instead of
 * resolving the token addresses from `getReserveData` first. */
const sparkLendTokensMapping = {
  [ChainId.EthMainnet]: MAINNET_SPARK_LEND_TOKENS,
  [ChainId.VNet]: MAINNET_SPARK_LEND_TOKENS,
} as const satisfies Record<ChainId, Readonly<Record<Address, SparkLendTokens>>>;

const getSparkLendTokens = (token: Address, chainId: ChainId): SparkLendTokens => {
  const mapping: Readonly<Record<Address, SparkLendTokens>> = sparkLendTokensMapping[chainId];
  if (mapping == null) throw new UnsupportedChainIdError(chainId);

  // Normalize casing to match the checksummed mapping keys.
  const tokens = mapping[getAddress(token)];
  if (tokens == null) throw new UnsupportedSparkLendTokenError(token, chainId);

  return tokens;
};

/** Returns the SparkLend reserve's spToken (e.g. spUSDC) for `token` on `chainId` (any
 * casing), throwing when the token has no registered reserve. */
export const getSparkLendSpToken = (token: Address, chainId: ChainId) =>
  getSparkLendTokens(token, chainId).spToken;

/** Returns the SparkLend reserve's variable debt token for `token` on `chainId` (any
 * casing), throwing when the token has no registered reserve. */
export const getSparkLendVToken = (token: Address, chainId: ChainId) =>
  getSparkLendTokens(token, chainId).variableDebtToken;
