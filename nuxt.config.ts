import { VantResolver } from "unplugin-vue-components/resolvers";
// vite.config.js
import Components from "unplugin-vue-components/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@vant/nuxt"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: {
    plugins: [
      Components({
        resolvers: [VantResolver()],
      }),
    ],
  },
  vant: {
    importStyle: false,
  },
});
