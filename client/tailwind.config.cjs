/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        lavender: "#F4ECFF",
        "lavender-soft": "#F9F4FF",
        lilac: "#DCC7FF",
        "lilac-deep": "#B091F0",
        blush: "#FFEAF7",
        "fee-ink": "#2F2143",
        "fee-accent": "#FBB6CE"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(76, 29, 149, 0.18)"
      },
      borderRadius: {
        "2xl": "1.5rem"
      }
    }
  },
  plugins: []
};
