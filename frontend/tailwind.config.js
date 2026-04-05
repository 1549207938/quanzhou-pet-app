/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bamboo-green': '#66BB6A',
        'sky-blue': '#4FC3F7',
        'healing-coin': '#FFCA28',
        'magic-crystal': '#AB47BC',
      },
      fontFamily: {
        heading: ['Varela Round', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
        'pill': '9999px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.05)',
      },
      dropShadow: {
        'text-glow': '0 1px 4px rgba(0,0,0,0.5)',
      }
    },
  },
  plugins: [],
}
