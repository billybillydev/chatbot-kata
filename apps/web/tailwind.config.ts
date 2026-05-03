import preset from "@chatbot-kata/css";
import type { Config } from "tailwindcss";

export default {
  presets: [preset],
  content: ["./app/**/{**,.client,.server}/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
