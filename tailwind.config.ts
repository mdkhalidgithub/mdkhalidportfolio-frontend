import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Primary blue: 600 is the main brand colour, 400 its light companion
        brand: {
          50: "#F5F9FC",
          100: "#E6EEFE",
          200: "#C9DAFD",
          300: "#9DBCFF",
          400: "#6597FF",
          500: "#4480F8",
          600: "#2C6DF3",
          700: "#1F57CC",
          800: "#1A459F",
          900: "#15316D",
          950: "#0D1E42",
        },
        // Secondary orange: "dark" is the readable shade for text on white
        accent: {
          DEFAULT: "#FF6E00",
          dark: "#C24E00",
        },
        // Neutral surfaces
        ink: {
          DEFAULT: "#121212",
          deep: "#0C0C0C",
          soft: "#1A1A1A",
          line: "#2A2A2A",
        },
        mist: "#F5F5F5",
      },
      fontFamily: {
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 0 24px 0 rgba(0, 0, 0, 0.08)",
        lift: "0 4px 24px 0 rgba(0, 0, 0, 0.32)",
      },
    },
  },
  plugins: [],
};
export default config;
