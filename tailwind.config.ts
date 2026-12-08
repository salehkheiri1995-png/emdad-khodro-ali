import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1B2B",
        navy: "#123A5A",
        steel: "#1F5578",
        amber: "#F59E0B",
        "amber-700": "#B45309",
        "amber-800": "#92400E",
        royal: "#1D5BD6",
        danger: "#EF4444",
        teal: "#14B8A6",
        mist: "#FAFAF8",
        cream: "#FFF8E7",
      },
      fontFamily: {
        sans: ["var(--font-vazirmatn)", "Segoe UI", "Tahoma", "Arial", "sans-serif"],
        display: ["var(--font-estedad)", "var(--font-vazirmatn)", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -18px rgba(11, 27, 43, 0.28)",
        float: "0 18px 50px -20px rgba(11, 27, 43, 0.55)",
      },
      borderRadius: {
        "2xl": "1.35rem",
        "3xl": "1.8rem",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulseRing 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
