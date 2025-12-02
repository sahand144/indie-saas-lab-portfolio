/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        monokai: {
          bg: "#272822",
          surface: "#3e3d32",
          darker: "#1e1f1c",
          text: "#f8f8f2",
          comment: "#75715e",
          yellow: "#e6db74",
          orange: "#fd971f",
          pink: "#f92672",
          purple: "#ae81ff",
          blue: "#66d9ef",
          green: "#a6e22e",
        },
      },
    },
  },
  plugins: [],
};
