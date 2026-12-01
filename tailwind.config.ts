import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Light editorial theme from the "Amber walnut morning" palette:
        // #EBEFEE #CCB499 #C8906D #BB6C43 #4A413C
        page: "#EEF0EF", // page background
        band: "#E4E7E5", // alternating section band
        card: "#F7F7F5", // media cards / surfaces
        line: "#D6D3CD", // hairlines
        ink: {
          DEFAULT: "#2A2421", // headings
          body: "#4A413C", // body text (palette walnut)
          soft: "#6E635B", // secondary text
          mute: "#8A7F77", // captions, labels
        },
        accent: {
          DEFAULT: "#9A5330", // italic accent words, links (AA on page)
          gold: "#C8906D", // short rules, markers
          sand: "#CCB499",
        },
        night: "#231D1A", // contact panel
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
