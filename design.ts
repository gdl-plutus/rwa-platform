/**
 * Design system — "soft fintech".
 *
 * Friendly, rounded, pastel. Neutral/universal (no maritime theme). The feel
 * we're after: approachable money app (think Mercury x Cash App), confident but
 * never childish. Boldness is spent on color + roundness + soft colored shadows;
 * everything else stays calm.
 */

export const tokens = {
  color: {
    bg: "#F6F5FF",        // lavender mist
    surface: "#FFFFFF",
    surfaceAlt: "#F0EEFF",
    primary: "#6C5CE7",   // periwinkle
    primaryDark: "#5A4BD4",
    primarySoft: "#EDEAFF",
    mint: "#00D9A3",      // success / yield
    mintSoft: "#D6FBF1",
    peach: "#FFB088",     // warm accent
    coral: "#FF6B6B",     // warning
    ink: "#1E1B3A",       // deep indigo text
    inkSoft: "#6B6890",
    line: "#ECEAFB",
  },
  radius: { sm: "10px", md: "16px", lg: "24px", pill: "999px" },
  shadow: {
    soft: "0 4px 20px rgba(108,92,231,0.10)",
    lift: "0 10px 36px rgba(108,92,231,0.18)",
    mint: "0 8px 28px rgba(0,217,163,0.22)",
  },
  font: {
    sans: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
  },
} as const;

export const classGlyph: Record<string, string> = {
  vessel: "🚢",
  "real-estate": "🏢",
  gold: "🥇",
};

export const classGradient: Record<string, string> = {
  vessel: "linear-gradient(135deg, #6C5CE7 0%, #8B7FF0 100%)",
  "real-estate": "linear-gradient(135deg, #00B8D9 0%, #00D9A3 100%)",
  gold: "linear-gradient(135deg, #FFB088 0%, #FFC79A 100%)",
};
