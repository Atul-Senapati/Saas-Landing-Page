import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {},
      colors: {
        mangnolia: "#EEEAF7",
        napoleon: "#3D3F47",
        "cornflower-blue": "#6080FF",
        lavender: "#E0D4FF",
        mercury: "#DCD5D5",
        whisperGrey: "#E5E5E5",
        navyBlue: "#1A83E4",
      },
      fontFamily: {
        inter: ["Inter"],
        poppins: ["Poppins"],
      },
    },
  },
  plugins: [
    require("tailwind-scrollbar-hide"),
    require("tailwindcss-animated"),
  ],
};
export default config;
