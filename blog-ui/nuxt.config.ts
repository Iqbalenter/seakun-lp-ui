// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      link: [
        // { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      ],
    },
  },
  serverDir: "./server",
  site: {
    url: process.env.NUXT_PUBLIC_WEB_BASE_URL,
    name: "Blog Sekaun | Info, Tips, dan Rekomendasi Terbaik",
    // ...etc
  },
  devtools: { enabled: true },
  css: ["~/assets/css/main.css", "~/assets/fonts/fonts.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  modules: ["nuxt-svgo", "@pinia/nuxt", "@nuxtjs/sitemap"],
  sitemap: {
    defaults: {
      lastmod: new Date().toISOString(),
      changefreq: "daily",
    },
    exclude: [
      "/components/**",
      "/blog-details/**",
      "/detail",
      "/film/**",
      "/preview",
      "/about",
    ],
    sources: ["/api/sitemap"],
  },
  svgo: {
    autoImportPath: "./assets/icons/",
    componentPrefix: "I",
  },

  // plugins: ["~/plugins/alert.js"],
  runtimeConfig: {
    public: {
      apiMaster: process.env.NUXT_PUBLIC_API_MASTER_URL,
      apiAuth: process.env.NUXT_PUBLIC_API_AUTH_URL,
      siteUrl: process.env.NUXT_PUBLIC_WEB_BASE_URL || "http://localhost:4000",
    },
  },

  compatibilityDate: "2024-10-07",
});
