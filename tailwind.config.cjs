/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/routes/**/*.svelte',
  ],
  theme: {
    extend: {
      colors: {
    
        "base": {
          DEFAULT: "#A50021",
          50: "#FFDBE2",
          100: "#FFB8C6",
          200: "#FF7591",
          300: "#FF2E58",
          400: "#EB002F",
          500: "#A50021",
          600: "#85001B",
          700: "#610013",
          800: "#42000D",
          900: "#1F0006",
          950: "#0F0003"
        }
      },
      flex: {
        '2': '2 2 0%',
        '3': '3 3 0%',
      },
      spacing: {
        "1/5": "20%",
      }

    },
  },
  plugins: [],
}
