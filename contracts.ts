/**
 * Deployed contract addresses on Base Sepolia.
 *
 * After running the deploy script (see README), paste the logged addresses here.
 * Until then these are zero addresses and the UI will show a "not configured"
 * state rather than calling a non-existent contract.
 */
export const CHAIN_ID = 84532; // Base Sepolia

export const CONTRACTS = {
  complianceRegistry: process.env.NEXT_PUBLIC_REGISTRY ?? "0x0000000000000000000000000000000000000000",
  feeConfig: process.env.NEXT_PUBLIC_FEE_CONFIG ?? "0x0000000000000000000000000000000000000000",
  mUSDC: process.env.NEXT_PUBLIC_MUSDC ?? "0x0000000000000000000000000000000000000000",
  mUSDT: process.env.NEXT_PUBLIC_MUSDT ?? "0x0000000000000000000000000000000000000000",
} as const;

/**
 * Assets are normally loaded from the backend API. For the testnet starter we
 * hardcode the one asset the deploy script creates. Add more here as you deploy
 * additional AssetTokens, or wire this to GET /api/v1/assets.
 */
export type AssetMeta = {
  serial: string;
  name: string;
  symbol: string;
  assetClass: "vessel" | "real-estate" | "gold";
  token: `0x${string}`;
  distributor: `0x${string}`;
  paymentToken: `0x${string}`;
  stablecoinSymbol: string;
  decimals: number;
  location: string;
  yieldLabel: string;
};

export const ASSETS: AssetMeta[] = [
  {
    serial: "BAH-01",
    name: "Tugboat Bahari 01 + Tongkang",
    symbol: "BAH01",
    assetClass: "vessel",
    token: (process.env.NEXT_PUBLIC_ASSET_BAH01 ?? "0x0000000000000000000000000000000000000000") as `0x${string}`,
    distributor: (process.env.NEXT_PUBLIC_DIST_BAH01 ?? "0x0000000000000000000000000000000000000000") as `0x${string}`,
    paymentToken: (process.env.NEXT_PUBLIC_MUSDT ?? "0x0000000000000000000000000000000000000000") as `0x${string}`,
    stablecoinSymbol: "mUSDT",
    decimals: 6,
    location: "Selat Makassar",
    yieldLabel: "Charter income",
  },
];

export const isConfigured = (addr: string) =>
  addr !== "0x0000000000000000000000000000000000000000";
