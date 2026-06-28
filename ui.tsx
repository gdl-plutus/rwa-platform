"use client";

import React from "react";

export function Button({
  children, onClick, disabled, variant = "primary", full, size = "md",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "mint" | "ghost" | "soft";
  full?: boolean;
  size?: "sm" | "md";
}) {
  const pad = size === "sm" ? "9px 16px" : "13px 22px";
  const fontSize = size === "sm" ? 13 : 15;
  const styles: Record<string, React.CSSProperties> = {
    primary: { background: "var(--primary)", color: "#fff", boxShadow: "0 8px 22px rgba(108,92,231,0.28)" },
    mint: { background: "var(--mint)", color: "#08312A", boxShadow: "0 8px 22px rgba(0,217,163,0.28)" },
    ghost: { background: "transparent", color: "var(--primary)", border: "1.5px solid var(--line)" },
    soft: { background: "var(--primary-soft)", color: "var(--primary)" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[variant],
        padding: pad,
        fontSize,
        fontWeight: 700,
        borderRadius: 999,
        width: full ? "100%" : undefined,
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "transform 0.12s, box-shadow 0.12s, opacity 0.12s",
        letterSpacing: 0.2,
      }}
      onMouseDown={(e) => { if (!disabled) (e.currentTarget.style.transform = "scale(0.97)"); }}
      onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      {children}
    </button>
  );
}

export function Card({ children, style, glow }: { children: React.ReactNode; style?: React.CSSProperties; glow?: boolean }) {
  return (
    <div
      className="float-in"
      style={{
        background: "var(--surface)",
        borderRadius: 24,
        padding: 22,
        boxShadow: glow ? "0 10px 36px rgba(108,92,231,0.18)" : "0 4px 20px rgba(108,92,231,0.10)",
        border: "1px solid var(--line)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Pill({ children, tone = "primary" }: { children: React.ReactNode; tone?: "primary" | "mint" | "peach" | "muted" }) {
  const tones: Record<string, React.CSSProperties> = {
    primary: { background: "var(--primary-soft)", color: "var(--primary)" },
    mint: { background: "var(--mint-soft)", color: "#07876B" },
    peach: { background: "#FFEEE3", color: "#C96B3C" },
    muted: { background: "var(--surface-alt)", color: "var(--ink-soft)" },
  };
  return (
    <span style={{ ...tones[tone], padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: 0.2 }}>
      {children}
    </span>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      style={{
        width: "100%",
        background: "var(--surface-alt)",
        border: "1.5px solid transparent",
        borderRadius: 14,
        padding: "13px 16px",
        fontSize: 16,
        fontWeight: 600,
        color: "var(--ink)",
        outline: "none",
        transition: "border 0.15s, background 0.15s",
        ...props.style,
      }}
      onFocus={(e) => { e.currentTarget.style.border = "1.5px solid var(--primary)"; e.currentTarget.style.background = "#fff"; props.onFocus?.(e); }}
      onBlur={(e) => { e.currentTarget.style.border = "1.5px solid transparent"; e.currentTarget.style.background = "var(--surface-alt)"; props.onBlur?.(e); }}
    />
  );
}
