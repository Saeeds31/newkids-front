// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["YekanBakh", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#FFF6E0",
          100: "#FFE8B2",
          200: "#FFD983",
          300: "#FDCB5B",
          400: "#F9C341", // رنگ اصلی (پنل و دکمه) [sign up.png]
          500: "#F2A51A",
          link: "#26c7f0", // رنگ لینک پشتیبانی [sign up.png]
          input: "#F4F5F7", // زمینه ورودی حالت غیرفعال [sign up.png]
        },
      },
      boxShadow: {
        card: "0 10px 45px rgba(31, 41, 55, 0.08)",
        "input-focus": "0 6px 26px rgba(249, 195, 65, 0.28)", // هاله‌ی زرد اطراف ورودی [hover.png]
        button: "0 6px 26px rgba(249, 195, 65, 0.35)",
      },
      spacing: {
        13: "3.25rem",
      },
    },
  },
  plugins: [],
};
