"use client";

import React, { useState } from "react";
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { formatUnits, parseUnits } from "viem";
import { AssetMeta, isConfigured } from "@/lib/contracts";
import { assetTokenAbi, distributorAbi, erc20Abi } from "@/abi";
import { classGlyph, classGradient } from "@/lib/design";
import { Button, Card, Pill, Input } from "./ui";

export function AssetCard({ asset, canInvest }: { asset: AssetMeta; canInvest: boolean }) {
  const { address } = useAccount();
  const [amount, setAmount] = useState("");
  const configured = isConfigured(asset.token);

  // ---- Live on-chain reads ----
  const { data: balance } = useReadContract({
    address: asset.token, abi: assetTokenAbi, functionName: "balanceOf",
    args: address ? [address] : undefined, query: { enabled: !!address && configured },
  });
  const { data: pending } = useReadContract({
    address: asset.distributor, abi: distributorAbi, functionName: "pending",
    args: address ? [address] : undefined, query: { enabled: !!address && configured },
  });
  const { data: supply } = useReadContract({
    address: asset.token, abi: assetTokenAbi, functionName: "totalSupply",
    query: { enabled: configured },
  });

  const held = balance ? Number(formatUnits(balance as bigint, 18)) : 0;
  const claimable = pending ? Number(formatUnits(pending as bigint, asset.decimals)) : 0;
  const issued = supply ? Number(formatUnits(supply as bigint, 18)) : 0;

  // ---- Writes ----
  const { writeContract, data: txHash, isPending } = useWriteContract();
  const { isLoading: confirming } = useWaitForTransactionReceipt({ hash: txHash });

  const pay = Number(amount) || 0;

  const handleApproveAndBuy = () => {
    // In production this is two steps (approve, then issueTo via backend-owner).
    // issueTo is owner-gated, so the real buy flow routes through the backend.
    // Here we trigger the approve the investor controls; the platform completes issuance.
    writeContract({
      address: asset.paymentToken, abi: erc20Abi, functionName: "approve",
      args: [asset.token, parseUnits(String(pay), asset.decimals)],
    });
  };

  const handleClaim = () => {
    writeContract({ address: asset.distributor, abi: distributorAbi, functionName: "claim" });
  };

  const busy = isPending || confirming;

  return (
    <Card glow style={{ padding: 0, overflow: "hidden" }}>
      {/* gradient header — the "balance card" signature */}
      <div style={{ background: classGradient[asset.assetClass], padding: "20px 22px", color: "#fff", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.85, marginBottom: 4 }}>
              {asset.location} · {asset.serial}
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, lineHeight: 1.2, maxWidth: 320 }}>{asset.name}</div>
          </div>
          <div style={{ fontSize: 40, lineHeight: 1 }}>{classGlyph[asset.assetClass]}</div>
        </div>
        {held > 0 && (
          <div style={{ marginTop: 16, background: "rgba(255,255,255,0.18)", borderRadius: 16, padding: "12px 16px", backdropFilter: "blur(8px)" }}>
            <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.9 }}>Your shares</div>
            <div style={{ fontSize: 26, fontWeight: 800 }}>{held.toLocaleString()}</div>
          </div>
        )}
      </div>

      <div style={{ padding: 22 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
          <Pill tone="mint">{asset.yieldLabel}</Pill>
          <Pill tone="muted">Settles in {asset.stablecoinSymbol}</Pill>
          {issued > 0 && <Pill tone="peach">{issued.toLocaleString()} shares issued</Pill>}
        </div>

        {/* claimable */}
        {claimable > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--mint-soft)", borderRadius: 16, padding: "14px 18px", marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#07876B" }}>Ready to claim</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#07876B" }}>
                {claimable.toLocaleString()} {asset.stablecoinSymbol}
              </div>
            </div>
            <Button variant="mint" size="sm" onClick={handleClaim} disabled={busy}>
              {busy ? "…" : "Claim"}
            </Button>
          </div>
        )}

        {/* buy */}
        {!configured ? (
          <div style={{ background: "var(--surface-alt)", borderRadius: 16, padding: 16, fontSize: 14, color: "var(--ink-soft)", fontWeight: 600, textAlign: "center" }}>
            Not deployed yet — add the address after running the deploy script.
          </div>
        ) : (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--ink-soft)", marginBottom: 8 }}>
              Invest ({asset.stablecoinSymbol})
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Input
                value={amount}
                onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="0"
                inputMode="numeric"
                disabled={!canInvest || busy}
              />
              <Button onClick={handleApproveAndBuy} disabled={!canInvest || pay <= 0 || busy}>
                {busy ? "Confirming…" : "Buy"}
              </Button>
            </div>
            {!canInvest && (
              <div style={{ fontSize: 12.5, color: "var(--ink-soft)", marginTop: 8, fontWeight: 500 }}>
                Connect your wallet and get verified to invest.
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
