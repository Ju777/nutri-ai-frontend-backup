module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],

  theme: {
    extend: {
      spacing: {
        logo: "48px",
      },
      colors: {
        /* Base */
        background: "#FBF1E8",
        text: "#141414",

        /* Brand */
        green: {
          900: "#35590B",
          500: "#668517",
        },

        yellow: "#D4A417",
        red: "#D73207",
        cyan: "#4ABEB3",

        /* UI semantics (IMPORTANT) */
        success: "#668517",
        warning: "#D4A417",
        error: "#D73207",
        info: "#4ABEB3",

        surface: {
          100: "#FFFFFF",
          200: "#F7EFE7",
        },
      },

      borderRadius: {
        sm: "12px",
        md: "20px",
        lg: "28px",
        xl: "40px",
        full: "999px",
      },

      boxShadow: {
        soft: "0 6px 20px rgba(20, 20, 20, 0.12)",
        sticker: "0 10px 30px rgba(0,0,0,0.10)",
        hover: "0 12px 40px rgba(20, 20, 20, 0.18)",
      },

      fontFamily: {
        display: ["Nunito", "Poppins", "system-ui"],
        body: ["Inter", "system-ui"],
      },

      transitionTimingFunction: {
        soft: "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
    },
  },

  plugins: [],
};
