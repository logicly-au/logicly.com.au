
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  srcDir: '.',
  dir: {
    public: 'static',
  },
  devServer: {
    host: '0.0.0.0',
    port: 8000,
  },
  app: {
    head: {
      title: 'Logicly',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'We bring twenty five years of knowledge and experience in research, strategy, design and technology to solve your complex information challenges. Our digital systems are built with innovative but practical thinking, flexibility and intuitive design, always with the user experience in mind.',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },
  modules: ['@nuxt/content', '@nuxtjs/tailwindcss'],
  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },
})
