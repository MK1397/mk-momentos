import { z } from 'zod'
import { defineCollection, defineConfig, defaultSchema } from 'v0-cms/config'

export default defineConfig({
  collections: {
    poetry: defineCollection({
      label: 'Poetry',
      schema: defaultSchema.extend({
        mood: z.string().optional(),
      }),
    }),
    journal: defineCollection({
      label: 'Momentos Journal',
      schema: defaultSchema.extend({
        mood: z.string().optional(),
        location: z.string().optional(),
      }),
    }),
  },
})
