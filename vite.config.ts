import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { archivePath, projectName, projects } from './src/projects.ts'

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
}

// Emit real entry points so shared project URLs work on a static host without rewrites.
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'collaboration-pages',
      enforce: 'post',
      generateBundle(_, bundle) {
        const home = bundle['index.html']
        if (home?.type !== 'asset') throw new Error('Missing homepage template')
        const page = (slug: string, title: string, description: string) => {
          const source = String(home.source)
            .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)} — IRO IRO Labs</title>`)
            .replace(/<meta name="description" content="[^"]*"/, () => `<meta name="description" content="${escapeHtml(description)}"`)
          this.emitFile({ type: 'asset', fileName: archivePath.slice(1) + slug + 'index.html', source })
        }
        page('', 'Collaborations', 'Explore IRO IRO’s collaborations in apparel, accessories, interiors and design consultancy.')
        for (const project of projects) {
          page(project.slug + '/', projectName(project) + ' — ' + project.title, project.story)
        }
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: ['index.html', 'textile-library/index.html'],
    },
  },
})
