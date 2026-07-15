/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Signature palette: deep leaf green (trust), warm saffron (energy),
        // masala terracotta (highlight), cream (warmth), charcoal (ink)
        leaf: {
          50: "#f1f7f0",
          100: "#dcebd9",
          200: "#b8d7b2",
          300: "#8fbd85",
          400: "#65a058",
          500: "#3f7d34",
          600: "#2f5233",
          700: "#264229",
          800: "#1e341f",
          900: "#152717",
        },
        saffron: {
          50: "#fdf3e8",
          100: "#fbe4c6",
          200: "#f6c98a",
          300: "#f0ab52",
          400: "#e8873a",
          500: "#d97022",
          600: "#b8571a",
          700: "#8f4315",
          800: "#6b3210",
          900: "#47210b",
        },
        masala: {
          400: "#d9603a",
          500: "#c1481d",
          600: "#a13a16",
          700: "#7d2e12",
        },
        cream: {
          50: "#fffdf9",
          100: "#fbf6ee",
          200: "#f5ecd9",
          300: "#ecdcbf",
        },
        ink: {
          800: "#2b2620",
          900: "#1c1812",
        },
      },
      fontFamily: {
        display: ["'Baloo 2'", "'Tiro Devanagari Marathi'", "sans-serif"],
        marathi: ["'Tiro Devanagari Marathi'", "'Noto Sans Devanagari'", "serif"],
        body: ["'Inter'", "'Noto Sans Devanagari'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px -8px rgba(43, 38, 32, 0.18)",
        card: "0 4px 20px -4px rgba(47, 82, 51, 0.15)",
        glass: "0 8px 32px 0 rgba(31, 38, 15, 0.1)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        stampIn: {
          "0%": { transform: "scale(1.4) rotate(-18deg)", opacity: "0" },
          "100%": { transform: "scale(1) rotate(-8deg)", opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        floatSlow: "floatSlow 5s ease-in-out infinite",
        stampIn: "stampIn 0.7s cubic-bezier(0.34,1.56,0.64,1) forwards",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
    },
  },
  plugins: [],
};
