/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "chateau-green": {
          DEFAULT: "#409962",
          50: "#B2DFC3",
          100: "#A3D9B8",
          200: "#87CDA1",
          300: "#6AC18B",
          400: "#4DB575",
          500: "#409962",
          600: "#2F7149",
          700: "#1F4A2F",
          800: "#0E2216",
          900: "#000000",
          950: "#000000",
        },
      },
      screens: {
        xxs: "380px",
        xs: "490px",
        xxl: "2100px",
      },
    },
    plugins: [],
  },
};
