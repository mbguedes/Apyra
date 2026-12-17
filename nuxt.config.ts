// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_URL = 'https://octantdigital.com.br'
const TITLE = 'Octant Digital — Engenharia da performance'
const DESCRIPTION
  = 'Estratégia, mídia e tecnologia para transformar presença digital em crescimento mensurável. Mídia full funnel, dados, BI e automação comercial para marcas em expansão e negócios locais.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss', '@nuxt/fonts'],

  components: [{ path: '~/components', pathPrefix: false }],

  fonts: {
    families: [
      { name: 'Geist', provider: 'google', weights: [400, 500, 600] },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500] },
    ],
    defaults: { fallbacks: { 'sans-serif': ['system-ui', 'Segoe UI', 'Arial'] } },
  },

  runtimeConfig: {
    public: { siteUrl: SITE_URL },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: TITLE,
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: DESCRIPTION },
        { name: 'theme-color', content: '#0F1C24' },
        { property: 'og:site_name', content: 'Octant Digital' },
        { property: 'og:locale', content: 'pt_BR' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:title', content: TITLE },
        { property: 'og:description', content: DESCRIPTION },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'canonical', href: SITE_URL },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})
