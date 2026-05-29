/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        summit: {
          900: "#070B0C",
          800: "#10181B",
          700: "#182328",
          600: "#223238"
        },
        ridge: {
          100: "#D5DFE2",
          200: "#A4B5BB",
          300: "#7B8E96"
        },
        pulse: {
          500: "#F26A2C",
          400: "#FF824A"
        },
        state: {
          recovery: "#57D4A6",
          ready: "#70D7FF",
          overload: "#FF6F61"
        }
      },
      boxShadow: {
        ridge: "0 16px 42px rgba(0,0,0,0.45)",
        insetline: "inset 0 0 0 1px rgba(255,255,255,0.08)"
      },
      fontFamily: {
        sans: ["DIN Alternate", "Avenir Next", "Segoe UI", "sans-serif"]
      },
      backgroundImage: {
        terrain:
          "radial-gradient(circle at 16% 12%, rgba(255,255,255,0.08), transparent 35%), radial-gradient(circle at 78% 26%, rgba(242,106,44,0.1), transparent 32%), linear-gradient(160deg, #070b0c 0%, #10181b 44%, #182328 100%)"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        fadeUp: "fadeUp 520ms ease-out forwards"
      }
    }
  },
  plugins: []
};
