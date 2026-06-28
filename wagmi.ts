"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { baseSepolia } from "wagmi/chains";

/**
 * wagmi config targeting Base Sepolia.
 *
 * The WalletConnect projectId is read from env. For local testing with just
 * MetaMask you can leave it as the placeholder — injected wallets still work.
 */
export const wagmiConfig = getDefaultConfig({
  appName: "Plutus RWA",
  projectId: process.env.NEXT_PUBLIC_WC_PROJECT_ID ?? "demo-project-id",
  chains: [baseSepolia],
  ssr: true,
});
