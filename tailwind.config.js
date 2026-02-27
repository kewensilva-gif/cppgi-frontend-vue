/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        orangePrimary: "#DC3F39",
        grayPrimary: "#242221",
      },
    },
    fontFamily: {
      sans: ['montserrat', 'sans-serif'],
    },
  },
  plugins: [],
}

