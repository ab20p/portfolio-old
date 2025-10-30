/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: { animation: {
      typewriter: "typewriter 2.5s steps(11) forwards infinite",
      
    },
    keyframes: {
      typewriter: {
        to: {
          left: "100%"
        }
      },
      
    }},
  },
  plugins: [],
}

