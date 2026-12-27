/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        ground: "#0a0a0a",
        surface: { DEFAULT: "#121413", hover: "#161817" },
        line: { DEFAULT: "#242826", strong: "#2a2f2d", hover: "#3d4a45" },
        heading: "#f2f4f3",
        body: "#d3d8d5",
        muted: "#a3aaa7",
        mint: { DEFAULT: "#6ee7b7", light: "#a7f3d0", ink: "#06120d" },
      },
      fontFamily: {
        sans: ['"Geist Variable"', "system-ui", "sans-serif"],
        mono: ['"Geist Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
