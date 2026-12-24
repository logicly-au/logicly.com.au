import { defineCollection, defineContentConfig } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    insights: defineCollection({
      type: 'page',
      source: 'insights/**/*.md',
    }),
    projects: defineCollection({
      type: 'page',
      source: 'projects/**/*.md',
    }),
  },
})
