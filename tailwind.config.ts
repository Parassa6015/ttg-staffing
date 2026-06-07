import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        // Brand scale — sophisticated corporate navy / slate
        navy: {
          50: "#eef2f8",
          100: "#d6e0ef",
          200: "#aec1df",
          300: "#7e9bca",
          400: "#5375b0",
          500: "#3a5894",
          600: "#2c4475",
          700: "#23365d",
          800: "#1b2a49",
          900: "#0f1c34",
          950: "#08101f",
        },
        gold: {
          50: "#fbf7ec",
          100: "#f6eccf",
          200: "#ecd79b",
          300: "#e1be63",
          400: "#d9a93e",
          500: "#c8902a",
          600: "#ad7122",
          700: "#8a531f",
          800: "#724320",
          900: "#61381f",
        },
        // Forest / golf green — primary accent
        green: {
          50: "#eef6f1",
          100: "#d6e9dd",
          200: "#aed4bb",
          300: "#7cb892",
          400: "#4f9a6c",
          500: "#2f7d4f",
          600: "#246340",
          700: "#1f4f35",
          800: "#1b402c",
          900: "#163326",
          950: "#0c1f17",
        },
        // Warm beige — surfaces & soft backgrounds
        beige: {
          50: "#fbf8f1",
          100: "#f6efe1",
          200: "#ece0c8",
          300: "#dfcba3",
          400: "#cdb074",
          500: "#bd9a52",
          600: "#a8823f",
          700: "#8a6834",
          800: "#71542f",
          900: "#5d4629",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
