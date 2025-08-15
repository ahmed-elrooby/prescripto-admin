/** @type {import('tailwindcss').Config} */
module.exports = {
 content: [
    "./src/**/*.{js,ts,jsx,tsx}", 
    "./src/components/**/*.{js,ts,jsx,tsx}", 
  ],  theme: {
    extend: {
      colors:{
        primary:"#5F6FFF",
        secondary:"#BEBEBE",
        secondary1:"#4B5563",
        bgprimary:"#F6F8FF",
        bgsecondary:"#F2F3FF"

      }
    },
  },
  plugins: [],
}

