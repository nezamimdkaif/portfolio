import type { Config } from "tailwindcss";

// "Cartoon space" theme (2026-12-19): warm cream page, deep-blue space panels,
// bright flat accents. No purple.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "#FFF8EC", // cream page
        card: "#FFFFFF",
        line: "#EADFCC", // hairlines
        ink: {
          DEFAULT: "#13204A", // headings, deep navy
          body: "#34405F",
          soft: "#5B6580",
          mute: "#7C849A",
        },
        space: { DEFAULT: "#0F2A78", deep: "#0A1D57", mid: "#1846B8" },
        accent: { DEFAULT: "#E5482F", gold: "#FFB627", sand: "#FFE3A3" },
        coral: "#FF6B4A",
        sun: "#FFB627",
        mint: "#2CCFA8",
        sky: "#4EB4FF",
        pink: "#FF8FB3",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      boxShadow: {
        pop: "4px 4px 0 0 #13204A",
        popsm: "3px 3px 0 0 #13204A",
      },
    },
  },
  plugins: [],
};
export default config;
