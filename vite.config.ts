import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { archivePath, projectName, projects } from './src/projects.ts'
import { aboutPath, libraryPath, processPath } from './src/navigation.ts'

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
        const page = (route: string, title: string, description: string) => {
          const source = String(home.source)
            .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(title)} — IRO IRO Labs</title>`)
            .replace(/<meta name="description" content="[^"]*"/, () => `<meta name="description" content="${escapeHtml(description)}"`)
          this.emitFile({ type: 'asset', fileName: route.slice(1) + 'index.html', source })
        }
        page(archivePath, 'Collaborations', 'Explore IRO IRO’s collaborations across fashion and living.')
        for (const project of projects) {
          page(archivePath + project.slug + '/', projectName(project) + ' — ' + project.title, project.story)
        }
        page(aboutPath, 'About', 'About IRO IRO Labs, an independent textile innovation studio in Jaipur.')
        page(processPath, 'Process', 'IRO IRO Labs’ circular textile process.')
        page(libraryPath, 'Library', 'The IRO IRO Labs textile library.')
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: ['index.html', 'textile-library/index.html'],
    },
  },
})
