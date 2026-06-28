"use client";

import React, { useState } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useReadContract, useWriteContract } from "wagmi";
import { ASSETS, CONTRACTS, isConfigured } from "@/lib/contracts";
import { registryAbi, erc20Abi } from "@/abi";
import { AssetCard } from "@/components/AssetCard";
import { Button, Card, Pill } from "@/components/ui";

export default function Home() {
  const { address, isConnected } = useAccount();
  const registryReady = isConfigured(CONTRACTS.complianceRegistry);

  // Live whitelist status from chain.
  const { data: whitelisted } = useReadContract({
    address: CONTRACTS.complianceRegistry as `0x${string}`,
    abi: registryAbi,
    functionName: "isWhitelisted",
    args: address ? [address] : undefined,
    query: { enabled: !!address && registryReady },
  });

  const isVerified = Boolean(whitelisted);
  const canInvest = isConnected && isVerified;

  const { writeContract } = useWriteContract();
  const dripFaucet = (token: string) => {
    writeContract({ address: token as `0x${string}`, abi: erc20Abi, functionName: "faucet" });
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Top bar */}
      <header style={{ position: "sticky", top: 0, zIndex: 10, background: "rgba(246,245,255,0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(135deg,#6C5CE7,#8B7FF0)", display: "grid", placeItems: "center", fontSize: 18, boxShadow: "0 6px 16px rgba(108,92,231,0.3)" }}>🌊</div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.3 }}>Plutus</div>
          </div>
          <ConnectButton showBalance={false} chainStatus="icon" accountStatus="address" />
        </div>
      </header>

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "28px 20px 80px" }}>
        {/* Hero */}
        <section style={{ textAlign: "center", padding: "32px 0 36px" }} className="float-in">
          <Pill tone="mint">Live on Base Sepolia testnet</Pill>
          <h1 style={{ fontSize: "clamp(30px, 6vw, 46px)", fontWeight: 800, letterSpacing: -1, lineHeight: 1.08, margin: "18px 0 12px" }}>
            Own a piece of the<br />
            <span style={{ background: "linear-gradient(120deg,#6C5CE7,#00D9A3)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              real world
            </span>
          </h1>
          <p style={{ fontSize: 17, color: "var(--ink-soft)", maxWidth: 460, margin: "0 auto", fontWeight: 500, lineHeight: 1.5 }}>
            Buy fractional shares of ships, property, and gold. Earn your slice of the income, paid in stablecoin.
          </p>
        </section>

        {/* Status / gate */}
        <StatusStrip
          isConnected={isConnected}
          isVerified={isVerified}
          registryReady={registryReady}
        />

        {/* Faucet helper */}
        {isConnected && (
          <Card style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontWeight: 800, fontSize: 15 }}>Need test funds? 💰</div>
              <div style={{ fontSize: 13.5, color: "var(--ink-soft)", fontWeight: 500 }}>
                Grab free mock stablecoin to try buying shares.
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Button variant="soft" size="sm" onClick={() => dripFaucet(CONTRACTS.mUSDC)} disabled={!isConfigured(CONTRACTS.mUSDC)}>
                Get mUSDC
              </Button>
              <Button variant="soft" size="sm" onClick={() => dripFaucet(CONTRACTS.mUSDT)} disabled={!isConfigured(CONTRACTS.mUSDT)}>
                Get mUSDT
              </Button>
            </div>
          </Card>
        )}

        {/* Assets */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "8px 4px 16px" }}>
          <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>Available assets</h2>
          <span style={{ fontSize: 13, color: "var(--ink-soft)", fontWeight: 600 }}>{ASSETS.length} listed</span>
        </div>
        <div style={{ display: "grid", gap: 18, gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))" }}>
          {ASSETS.map((a) => (
            <AssetCard key={a.serial} asset={a} canInvest={canInvest} />
          ))}
        </div>

        <footer style={{ textAlign: "center", marginTop: 56, fontSize: 13, color: "var(--ink-soft)", fontWeight: 500 }}>
          Testnet preview · no real funds · contracts pending external audit
        </footer>
      </main>
    </div>
  );
}

function StatusStrip({ isConnected, isVerified, registryReady }: { isConnected: boolean; isVerified: boolean; registryReady: boolean }) {
  let step: { title: string; sub: string; tone: "primary" | "mint" | "peach" } | null = null;

  if (!registryReady) {
    step = { title: "Contracts not configured yet", sub: "Run the deploy script and paste addresses into your env to go live.", tone: "peach" };
  } else if (!isConnected) {
    step = { title: "Connect your wallet to start", sub: "Your wallet holds the shares you buy — connect to begin.", tone: "primary" };
  } else if (!isVerified) {
    step = { title: "Get verified to invest", sub: "Complete a quick identity check. Once approved, your wallet is whitelisted automatically.", tone: "primary" };
  }

  if (!step) {
    return (
      <Card style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 12, background: "var(--mint-soft)", border: "none" }}>
        <span style={{ fontSize: 24 }}>✅</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15, color: "#07876B" }}>You&apos;re verified — ready to invest</div>
          <div style={{ fontSize: 13.5, color: "#0A9E7C", fontWeight: 500 }}>Pick an asset below and buy your first shares.</div>
        </div>
      </Card>
    );
  }

  return (
    <Card style={{ marginBottom: 24, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
      <div style={{ flex: 1, minWidth: 220 }}>
        <div style={{ fontWeight: 800, fontSize: 15 }}>{step.title}</div>
        <div style={{ fontSize: 13.5, color: "var(--ink-soft)", fontWeight: 500 }}>{step.sub}</div>
      </div>
      {isConnected && !isVerified && registryReady && (
        <Pill tone="primary">Verification via the platform dashboard</Pill>
      )}
    </Card>
  );
}
