module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ["WorkSans_400Regular"],
        medium: ["WorkSans_500Medium"],
        semibold: ["WorkSans_600SemiBold"],
        bold: ["WorkSans_700Bold"],
      },
      colors: {
        primary: "#030014",
        secondary: "#151312",
        light: {
          100: "#D6C7FF",
          200: "#A8B5DB",
          300: "#9CA4AB",
        },
        dark: {
          100: "#221F3D",
          200: "#0F0D23",
        },
        accent: "#AB8BFF",
        background: "#F9F9F9",
        brand: {
          DEFAULT: "#40843C",
          light: "#F2FFF2",
          subtle: "#D4E9D7",
          pale: "#DEFFDC",
        },
        content: {
          primary: "#121212",
          secondary: "#4D4D4D",
          muted: "#9CA3AF",
          inverse: "#FFFFFF",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          page: "#F9F9F9",
          subtle: "#EBEBEB",
        },
        status: {
          error: "#B70012",
          "error-bright": "#EF4444",
          "error-bg": "#FFE1E4",
          warning: "#c2410c",
          "warning-bg": "#FFEEDC",
          "info-bg": "#E6F3FF",
          "info-text": "#CFE2F3",
          "purple-bg": "#EDE3FF",
          "purple-alt": "#E9DCFF",
        },
      },
    },
  },
  plugins: [],
};
