/// <reference types="vite/client" />

declare module 'virtual:momentos-content' {
  export interface CmsEntry {
    slug: string
    title: string
    body: string
    bodyHtml: string
    data: {
      date?: string
      description?: string
      mood?: string
      status: 'draft' | 'published'
      tags?: string[]
    }
  }

  export const poems: CmsEntry[]
  export const journal: CmsEntry[]
}
