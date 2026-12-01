import type { CSSProperties } from "react";

export type ThemeId = "electric-cyan" | "electric-crimson";

export type ThemeConfig = {
  id: ThemeId;
  label: string;
  portrait: string;
  colors: {
    bg: string;
    bgRgb: string;
    panel: string;
    panel2: string;
    panel3: string;
    border: string;
    borderSoft: string;
    text: string;
    textMute: string;
    textDim: string;
    accent: string;
    accentSoft: string;
    accentDeep: string;
    accentHighlight: string;
    accentRgb: string;
    onAccent: string;
  };
  effects: {
    accentGlow: string;
    accentGlowStrong: string;
    textGlow: string;
    radialGlow: string;
    spotlightAlpha: number;
  };
};

/**
 * Central portfolio theme registry.
 * Add new themes here and switch via `DEFAULT_THEME_ID` or
 * `NEXT_PUBLIC_PORTFOLIO_THEME` at deploy/build time.
 */
export const THEMES: Record<ThemeId, ThemeConfig> = {
  "electric-cyan": {
    id: "electric-cyan",
    label: "Obsidian & Electric Cyan",
    portrait: "/me-cyan.jpg",
    colors: {
      bg: "#0a0a0a",
      bgRgb: "10, 10, 10",
      panel: "#111417",
      panel2: "#171b20",
      panel3: "#1e2329",
      border: "#262c33",
      borderSoft: "#1b2026",
      text: "#f3f6f8",
      textMute: "#949fa8",
      textDim: "#8b96a0",
      accent: "#00d9ff",
      accentSoft: "#5ce8ff",
      accentDeep: "#0099b8",
      accentHighlight: "#a6f4ff",
      accentRgb: "0, 217, 255",
      onAccent: "#061014",
    },
    effects: {
      accentGlow:
        "0 0 22px rgba(0, 217, 255, 0.36), 0 0 58px rgba(0, 217, 255, 0.18)",
      accentGlowStrong:
        "0 0 12px rgba(0, 217, 255, 0.55), 0 0 38px rgba(0, 217, 255, 0.42), 0 0 88px rgba(0, 217, 255, 0.24)",
      textGlow:
        "0 0 18px rgba(0, 217, 255, 0.42), 0 0 36px rgba(0, 217, 255, 0.22)",
      radialGlow:
        "radial-gradient(circle at center, rgba(0, 217, 255, 0.15) 0%, rgba(0, 217, 255, 0.04) 32%, transparent 70%)",
      spotlightAlpha: 0.12,
    },
  },
  "electric-crimson": {
    id: "electric-crimson",
    label: "Obsidian & Electric Crimson",
    portrait: "/me.jpg",
    colors: {
      bg: "#0a0a0a",
      bgRgb: "10, 10, 10",
      panel: "#141416",
      panel2: "#1a1a1d",
      panel3: "#202024",
      border: "#2a2a2e",
      borderSoft: "#1f1f23",
      text: "#f5f5f5",
      textMute: "#9a9a9f",
      textDim: "#939398",
      accent: "#ff2e63",
      accentSoft: "#ff5c83",
      accentDeep: "#c4194a",
      accentHighlight: "#ff8fae",
      accentRgb: "255, 46, 99",
      onAccent: "#0a0a0a",
    },
    effects: {
      accentGlow:
        "0 0 24px rgba(255, 46, 99, 0.45), 0 0 64px rgba(255, 46, 99, 0.25)",
      accentGlowStrong:
        "0 0 12px rgba(255, 46, 99, 0.65), 0 0 40px rgba(255, 46, 99, 0.55), 0 0 96px rgba(255, 46, 99, 0.35)",
      textGlow:
        "0 0 16px rgba(255, 46, 99, 0.55), 0 0 32px rgba(255, 46, 99, 0.35)",
      radialGlow:
        "radial-gradient(circle at center, rgba(255, 46, 99, 0.18) 0%, rgba(255, 46, 99, 0.05) 30%, transparent 70%)",
      spotlightAlpha: 0.14,
    },
  },
};

export const DEFAULT_THEME_ID: ThemeId = "electric-cyan";

export function resolveThemeId(raw?: string | null): ThemeId {
  if (!raw) return DEFAULT_THEME_ID;
  const normalized = raw.trim().toLowerCase();
  return normalized in THEMES ? (normalized as ThemeId) : DEFAULT_THEME_ID;
}

export function getActiveTheme(): ThemeConfig {
  return THEMES[resolveThemeId(process.env.NEXT_PUBLIC_PORTFOLIO_THEME)];
}

export function getThemeCssVariables(theme: ThemeConfig): CSSProperties {
  const { colors, effects } = theme;
  return {
    "--color-bg": colors.bg,
    "--color-panel": colors.panel,
    "--color-panel-2": colors.panel2,
    "--color-panel-3": colors.panel3,
    "--color-border": colors.border,
    "--color-border-soft": colors.borderSoft,
    "--color-text": colors.text,
    "--color-text-mute": colors.textMute,
    "--color-text-dim": colors.textDim,
    "--color-accent": colors.accent,
    "--color-accent-soft": colors.accentSoft,
    "--color-accent-deep": colors.accentDeep,
    "--color-accent-highlight": colors.accentHighlight,
    "--color-on-accent": colors.onAccent,
    "--bg-rgb": colors.bgRgb,
    "--accent-rgb": colors.accentRgb,
    "--accent-glow": effects.accentGlow,
    "--accent-glow-strong": effects.accentGlowStrong,
    "--text-glow": effects.textGlow,
    "--radial-glow": effects.radialGlow,
  } as CSSProperties;
}

export const ACTIVE_THEME = getActiveTheme();
export const THEME_COLORS = ACTIVE_THEME.colors;
