/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#050509",
          card: "#0A0A12",
          elevated: "#10101A",
          hover: "#16162A",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#E8C97A",
          dark: "#A88A3C",
          muted: "rgba(201, 168, 76, 0.15)",
        },
        rose: {
          DEFAULT: "#C4607A",
          light: "#D4809A",
          muted: "rgba(196, 96, 122, 0.15)",
        },
        teal: {
          DEFAULT: "#2DBFA0",
          light: "#4DD9BA",
          muted: "rgba(45, 191, 160, 0.15)",
        },
        indigo: {
          DEFAULT: "#6366F1",
          light: "#818CF8",
          muted: "rgba(99, 102, 241, 0.15)",
        },
        text: {
          primary: "#F0EDE8",
          muted: "#8A8799",
          dim: "#5A586A",
        },
        border: {
          DEFAULT: "rgba(240, 237, 232, 0.08)",
          hover: "rgba(240, 237, 232, 0.15)",
        },
      },
      fontFamily: {
        heading: ["Syne", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "display-sm": ["1.75rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(135deg, #C9A84C, #E8C97A)",
        "gradient-gold-rose": "linear-gradient(135deg, #C9A84C, #C4607A)",
        "gradient-teal": "linear-gradient(135deg, #2DBFA0, #4DD9BA)",
        "gradient-radial": "radial-gradient(ellipse at center, var(--tw-gradient-stops))",
        "gradient-radial-top": "radial-gradient(ellipse at top, var(--tw-gradient-stops))",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "slide-up": "slide-up 0.6s ease-out forwards",
        "typing-dot": "typing-dot 1.4s infinite ease-in-out",
      },
      keyframes: {
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "typing-dot": {
          "0%, 80%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "40%": { opacity: "1", transform: "scale(1)" },
        },
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
