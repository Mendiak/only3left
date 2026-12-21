import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: {
    // Touch devices keep :hover after a tap; only apply hover styles when a
    // real pointer is available so cards and chips never stay "stuck" active.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0b",
        surface: "#141414",
        raised: "#1a1a1a",
        accent: "#ffe44d",
        paper: "#f5f5f5",
        muted: "#9a9a9a",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 24px 48px -24px rgba(0, 0, 0, 0.85)",
      },
      keyframes: {
        "slow-pulse": {
          "0%, 100%": { opacity: "0.72", transform: "translateY(0)" },
          "50%": { opacity: "1", transform: "translateY(-2px)" },
        },
        "glow-pulse": {
          "0%, 100%": { textShadow: "0 0 8px rgba(255,228,77,0.2)" },
          "50%": { textShadow: "0 0 24px rgba(255,228,77,0.6), 0 0 48px rgba(255,228,77,0.2)" },
        },
        "dot-blink": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        "stock-drop": {
          "0%": { width: "0%" },
          "100%": { width: "var(--stock-width)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.97)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "card-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255,228,77,0)" },
          "50%": { boxShadow: "0 0 20px -8px rgba(255,228,77,0.3)" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translate3d(16px, 8px, 0) scale(0.98)" },
          "100%": { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" },
        },
        "toast-out": {
          "0%": { opacity: "1", transform: "translate3d(0, 0, 0) scale(1)" },
          "100%": { opacity: "0", transform: "translate3d(0, 8px, 0) scale(0.98)" },
        },
      },
      animation: {
        "slow-pulse": "slow-pulse 5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "dot-blink": "dot-blink 1.2s ease-in-out infinite",
        "stock-drop": "stock-drop 1.5s ease-out forwards",
        "fade-in": "fade-in 0.4s ease-out",
        "fade-in-up": "fade-in-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        "scale-in": "scale-in 0.3s ease-out",
        shimmer: "shimmer 1.5s ease-in-out infinite",
        "card-glow": "card-glow 3s ease-in-out infinite",
        "toast-in": "toast-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) both",
        "toast-out": "toast-out 0.18s ease-in both",
      },
    },
  },
  plugins: [],
};

export default config;
