/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "0.1", transform: "scale(1)" },
          "50%": { opacity: "0.2", transform: "scale(1.1)" },
        },
        floatCta1: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(40px, 30px) scale(1.1)" },
        },
        floatCta2: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-30px, -40px) scale(1.05)" },
        },
        floatCta3: {
          "0%, 100%": {
            transform: "translate(-50%, -50%) scale(1)",
            opacity: "0.3",
          },
          "50%": {
            transform: "translate(-50%, -50%) scale(1.2)",
            opacity: "0.5",
          },
        },
      },
      animation: {
        glowPulse: "glowPulse 4s ease-in-out infinite",
        floatCta1: "floatCta1 6s ease-in-out infinite",
        floatCta2: "floatCta2 7s ease-in-out infinite",
        floatCta3: "floatCta3 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
