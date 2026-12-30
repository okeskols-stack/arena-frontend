/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        brand: {
          red: "#ef4444",
          dark: "#dc2626",
          deeper: "#b91c1c",
          soft: "#3a1618",
        },

        arena: {
          black: "#0a0a0b",
          dark: "#141517",
          card: "#1c1e21",
          hover: "#24272b",
          border: "#2a2d31",
          muted: "#8b9196",
          text: "#f1f3f4",
        },

        status: {
          green: "#22c55e",
          "green-soft": "#12301f",
          blue: "#3b82f6",
          "blue-soft": "#14233f",
          gold: "#f5b301",
          "gold-soft": "#33270a",
        },
      },

      fontFamily: {
        // Uses the native Apple system face where available, with reliable web fallbacks.
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "Outfit",
          "sans-serif",
        ],
      },

      spacing: {
        "app-header": "var(--header-height)",
        "app-nav": "var(--bottom-nav-height)",
      },

      height: {
        "app-header": "var(--header-height)",
        "app-nav": "var(--bottom-nav-height)",
      },

      minWidth: {
        touch: "44px",
      },

      minHeight: {
        touch: "44px",
      },

      borderRadius: {
        control: "var(--radius-control)",
        card: "var(--radius-card)",
        sheet: "var(--radius-sheet)",
      },

      transitionDuration: {
        fast: "var(--motion-fast)",
        standard: "var(--motion-standard)",
        emphasized: "var(--motion-emphasized)",
      },

      transitionTimingFunction: {
        standard: "var(--ease-standard)",
      },
    },
  },

  plugins: [],
};
