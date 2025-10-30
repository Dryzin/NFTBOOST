// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = { // <-- Mude de 'export default' para 'module.exports'
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Isso configura suas classes customizadas: font-inter e font-poppins
        inter: ['var(--font-inter)', 'sans-serif'], 
        poppins: ['var(--font-poppins)', 'sans-serif'],
        // (Opcional, mas recomendado) Define a fonte padrão como 'inter'
        sans: ['var(--font-inter)', 'sans-serif'], 
      },
      colors: {
        'blue-primary': '#1D4FFE',
        'green-primary': '#4BCE97',
      },
      // ... outras customizações (keyframes, animation)
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
};