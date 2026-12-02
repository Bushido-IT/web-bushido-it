/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        crema: {
          DEFAULT: '#F3EFE7', // fondo general
          claro: '#FAF8F3',   // tarjetas sobre el fondo
          borde: '#DDD5C6',   // líneas y bordes suaves
        },
        navy: {
          DEFAULT: '#14213D', // textos, bloques oscuros, footer
          suave: '#46506A',   // texto secundario sobre crema
          claro: '#24365E',   // hover de botones navy
        },
        rojo: {
          DEFAULT: '#C8362A', // botones, detalles, precios
          oscuro: '#A62B21',  // hover de botones
        },
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
