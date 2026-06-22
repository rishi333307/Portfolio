/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#05070D",
        "void-soft": "#0A0E1A",
        cyan: {
          DEFAULT: "#22D3EE",
          soft: "#5EEAD4",
        },
        violet: {
          // Updated to the brief's exact Secondary Accent (#8B5CF6).
          // Changing the token here realigns every text-violet/
          // border-violet/bg-violet usage site-wide in one place,
          // rather than touching dozens of individual components.
          DEFAULT: "#8B5CF6",
          deep: "#7C3AED",
        },
        // ── Premium redesign palette (visual-stack-upgrade pass) ──────────
        // Layered background depth: deepest → mid → lifted, used for
        // section-to-section atmosphere rather than one flat void color.
        deep: "#020617",
        mid: "#071122",
        lifted: "#0B1324",
        // Card/panel surface — distinct from the page background so glass
        // panels read as actual elevated surfaces, not just a border.
        surface: "#0F172A",
        gold: {
          DEFAULT: "#FBBF24",
        },
        ink: {
          // Text scale: primary / secondary / muted
          DEFAULT: "#F8FAFC",
          soft: "#CBD5E1",
          muted: "#94A3B8",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-space)", "sans-serif"],
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(8px, -14px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        holoFlicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.55" },
          "94%": { opacity: "1" },
          "96%": { opacity: "0.8" },
          "97%": { opacity: "1" },
        },
      },
      animation: {
        drift: "drift 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        scanline: "scanline 7s linear infinite",
        holoFlicker: "holoFlicker 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
