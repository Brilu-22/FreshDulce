// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        'primary': '#A8D8C9', // Mint green
        'primary-dark': '#87B5A8',
        'primary-light': '#C4E5DB',
        'background': '#F0F7F4',
        'text-main': '#2F4858',
      },
    },
  },
  plugins: [],
};