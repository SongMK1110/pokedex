import "vuetify/styles";
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import "@mdi/font/css/materialdesignicons.min.css";

export const vuetify = createVuetify({
  theme: {
    defaultTheme: "light",
    themes: {
      light: {
        dark: false,
        colors: {
          background: "#ffffff",
          surface: "#f5f5f5",
          primary: "#4e8cff",
          secondary: "#ffd54a",
          success: "#4caf50",
          error: "#f44336",
          info: "#2196f3",
          warning: "#ff9800",
        },
      },
      dark: {
        dark: true,
        colors: {
          background: "#0a0f1e",
          surface: "#0f162b",
          primary: "#4e8cff",
          secondary: "#ffd54a",
          success: "#7ae582",
        },
      },
    },
  },
  icons: {
    defaultSet: "mdi",
    aliases,
    sets: { mdi },
  },
});
