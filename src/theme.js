import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  styles: {
    global: {
      "html, body": {
        bg: "radial-gradient(circle at top left, #1a1033, #0a0515)",
        color: "gray.200",
        fontFamily: "'Poppins', sans-serif",
        overflowX: "hidden",
      },
      "*": {
        transition: "all 0.2s ease-in-out",
      },
      // Buttons
      button: {
        bgGradient: "linear(to-r, #7f5af0, #2cb67d)",
        color: "white",
        fontWeight: "bold",
        borderRadius: "md",
        _hover: {
          bgGradient: "linear(to-r, #2cb67d, #7f5af0)",
          boxShadow: "0 0 15px #7f5af0",
          transform: "scale(1.05)",
        },
        transition: "all 0.3s ease-in-out",
      },
      // Output box glowing border
      ".output-box": {
        border: "2px solid",
        borderColor: "#2cb67d",
        borderRadius: "12px",
        boxShadow: "0 0 20px rgba(124, 58, 237, 0.3)",
        background:
          "linear-gradient(145deg, rgba(15, 10, 25, 0.85), rgba(26, 16, 51, 0.9))",
        backdropFilter: "blur(12px)",
        color: "#cbd5e1",
        fontFamily: "monospace",
      },
      // Code editor area glow
      ".editor-box": {
        border: "2px solid transparent",
        borderRadius: "12px",
        background:
          "linear-gradient(#0f0a19, #0f0a19) padding-box, linear-gradient(90deg, #7f5af0, #2cb67d, #7f5af0) border-box",
        backgroundOrigin: "border-box",
        backgroundClip: "padding-box, border-box",
        animation: "borderGlow 5s linear infinite",
      },
      "@keyframes borderGlow": {
        "0%": { filter: "hue-rotate(0deg)" },
        "100%": { filter: "hue-rotate(360deg)" },
      },
    },
  },
});

export default theme;
