import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pearl: {
          50: "#FFFFFF",
          100: "#F5F5F7",
          200: "#ECEEF2",
        },
        ink: {
          900: "#1D1D1F",
          600: "#6E6E73",
          500: "#86868B",
        },
        electric: {
          500: "#0071E3",
          600: "#0066CC",
          50: "#EFF6FF",
        },
        verified: {
          bg: "#DCFCE7",
          text: "#166534",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        bento: "0 12px 32px rgba(0, 0, 0, 0.04)",
        "bento-hover": "0 18px 40px rgba(0, 0, 0, 0.07)",
      },
      borderRadius: {
        bento: "22px",
      },
    },
  },
  plugins: [],
};

export default config;
