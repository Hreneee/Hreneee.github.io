import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { projectPaths } from './src/app/project-paths'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    {
      name: 'professional-static-routes',
      async writeBundle({ dir }) {
        if (!dir) return
        const html = await readFile(path.join(dir, 'index.html'), 'utf8')
        const routes = ['', 'about', 'projects', 'experience', 'skills', 'contact',
          ...projectPaths.map(slug => `projects/${slug}`)]
        await Promise.all(routes.map(async route => {
          const folder = path.join(dir, 'portfolio', route)
          await mkdir(folder, { recursive: true })
          await writeFile(path.join(folder, 'index.html'), html)
        }))
      },
    },
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
