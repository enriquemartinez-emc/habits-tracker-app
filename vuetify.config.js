import { defineVuetifyConfiguration } from "vuetify-nuxt-module/custom-configuration";
import colors from "vuetify/util/colors";

export default defineVuetifyConfiguration({
  /* vuetify options */
  theme: {
    themes: {
      light: {
        dark: false,
        colors: {
          primary: colors.orange.darken1, // #E53935
          secondary: colors.orange.lighten4, // #FFCDD2
        },
      },
      dark: {
        dark: true,
        colors: {
          primary: colors.indigo.darken3, // #E53935
          secondary: colors.indigo.lighten4, // #FFCDD2
        },
      },
    },
  },
});
