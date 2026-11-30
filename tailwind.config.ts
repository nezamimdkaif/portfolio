import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // "Amber walnut morning" palette: #EBEFEE #CCB499 #C8906D #BB6C43 #4A413C
        ink: {
          950: "#EBEFEE", // page
          900: "#F3F0EB", // section bands / panels
          800: "#E7E0D6", // hover
          700: "#DDD1C2", // hairlines
          600: "#CCB499", // stronger borders
        },
        card: "#FAF8F5", // cards and surfaces
        paper: {
          DEFAULT: "#4A413C", // main text (walnut)
          dim: "#574D47", // secondary text
          mute: "#6B5F57", // captions
        },
        signal: {
          DEFAULT: "#9A5330", // accent for text/buttons (burnt orange, AA contrast)
          bright: "#BB6C43", // palette accent for fills and highlights
          soft: "#C8906D",
          50: "#F7ECE5",
          100: "#F0DCCF",
          200: "#E3BFA8",
          700: "#7E4326",
        },
        walnut: "#4A413C",
        mint: "#857669", // neutral data colour (paired with the accent)
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
export default config;
