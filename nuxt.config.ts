// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ["@/assets/css/globals.scss"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["vuetify-nuxt-module", "nuxt-auth-utils"],
  runtimeConfig: {
    public: {
      testMode: true,
    },
  },
});
