import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Dark "Amber walnut night": built from the palette #EBEFEE #CCB499 #C8906D #BB6C43 #4A413C
        ink: {
          950: "#0E0C0B", // page
          900: "#151210", // raised bands
          800: "#1E1A17", // hover / tracks
          700: "#2C2622", // hairlines
          600: "#4A413C", // stronger lines (walnut)
        },
        card: "#141110",
        paper: {
          DEFAULT: "#EBEFEE", // main text
          dim: "#BDB4AC", // secondary text
          mute: "#8E847C", // captions
        },
        signal: {
          DEFAULT: "#D9A07A", // accent for text on dark
          bright: "#C8906D", // palette accent
          deep: "#BB6C43",
          sand: "#CCB499",
        },
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
        serif: ["var(--font-plex-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
