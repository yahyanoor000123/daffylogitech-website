import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#031D34",
          900: "#062B4A",
          800: "#0A3B61",
          700: "#0F4D77"
        },
        ocean: {
          600: "#0F86A7",
          500: "#18A3C7",
          400: "#45BAD3"
        },
        cream: {
          50: "#FFFDF8",
          100: "#FBF5E9",
          200: "#F3E8D4"
        },
        slatebrand: {
          50: "#F6F8FA",
          100: "#EDF1F4",
          300: "#CBD4DC",
          500: "#657481",
          700: "#364653"
        }
      },
      boxShadow: {
        premium: "0 24px 70px rgba(3, 29, 52, 0.14)",
        card: "0 14px 40px rgba(3, 29, 52, 0.08)",
        glow: "0 0 60px rgba(24, 163, 199, 0.22)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
