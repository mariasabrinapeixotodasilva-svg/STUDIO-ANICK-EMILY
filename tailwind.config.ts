import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        rose: { DEFAULT: "#C4788A", light: "#F5E8EB", dark: "#8B4A5A" },
        gold: { DEFAULT: "#B8936A", light: "#F5EDE3" },
        cream: "#FAF7F5",
      },
    },
  },
  plugins: [],
};
export default config;
