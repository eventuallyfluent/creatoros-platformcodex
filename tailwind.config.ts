import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        sand: "#F8FAFC",
        ember: "#2563EB",
        moss: "#0EA5E9",
        slate: "#475569"
      },
      boxShadow: {
        panel: "0 24px 60px rgba(15, 23, 42, 0.08)"
      },
      borderRadius: {
        panel: "28px"
      }
    }
  },
  plugins: []
};

export default config;
