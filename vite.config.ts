import { resolve, sep } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createCms } from 'v0-cms'
import { Content } from 'v0-cms/react'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import cmsConfig from './v0-cms.config.ts'

const virtualId = '\0virtual:momentos-content'
const cms = createCms({ config: cmsConfig })

const cmsContent = {
  name: 'momentos-cms-content',
  resolveId(id: string) {
    return id === 'virtual:momentos-content' ? virtualId : null
  },
  async load(id: string) {
    if (id !== virtualId) return null
    const [poemEntries, journalEntries] = await Promise.all([
      cms.getEntries('poetry'),
      cms.getEntries('journal'),
    ])
    const renderEntry = (entry: (typeof poemEntries)[number]) => ({
      ...entry,
      bodyHtml: entry.body ? renderToStaticMarkup(createElement(Content, { markdown: entry.body })) : '',
    })
    const publishedPoems = poemEntries.filter((entry) => entry.data.status === 'published').map(renderEntry)
    const publishedJournal = journalEntries.filter((entry) => entry.data.status === 'published').map(renderEntry)
    return `export const poems = ${JSON.stringify(publishedPoems)};\nexport const journal = ${JSON.stringify(publishedJournal)};`
  },
  configureServer(server: import('vite').ViteDevServer) {
    const contentDirectory = resolve(process.cwd(), '.v0-cms')
    server.watcher.add(contentDirectory)
    server.watcher.on('all', (_event, filePath) => {
      const absolutePath = resolve(filePath)
      if (!absolutePath.startsWith(`${contentDirectory}${sep}`) || !absolutePath.endsWith('.md')) return
      const module = server.moduleGraph.getModuleById(virtualId)
      if (module) server.moduleGraph.invalidateModule(module)
      server.ws.send({ type: 'full-reload' })
    })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cmsContent],
  server: { host: '0.0.0.0', allowedHosts: ['sb-3iijxf3udky7.vercel.run'] },
  preview: { host: '0.0.0.0' },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test-setup.ts',
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
