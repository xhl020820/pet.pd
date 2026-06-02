import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#24323b",
        muted: "#64747f",
        line: "#dde7e8",
        mint: "#62c6b7",
        coral: "#ff7f6e",
        sky: "#eaf7fb",
        leaf: "#3e8f7b",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(30, 60, 70, 0.13)",
      },
      fontFamily: {
        sans: [
          "Microsoft YaHei",
          "PingFang SC",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
