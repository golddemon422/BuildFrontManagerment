import { generateProjectReadme } from '../../../readme/generateProjectReadme'
import type { GeneratorSchema } from '../../../../types/generatorSchema'

export function viteConfigJs(): string {
  return `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  }
})
`
}

export function jsconfigJson(): string {
  return JSON.stringify(
    {
      compilerOptions: {
        baseUrl: '.',
        paths: { '@/*': ['src/*'] },
        jsx: 'react-jsx',
        module: 'ESNext',
        moduleResolution: 'bundler',
        target: 'ES2022',
        checkJs: false,
        noEmit: true,
        allowSyntheticDefaultImports: true,
        resolveJsonModule: true
      },
      include: ['src/**/*', 'vite.config.js']
    },
    null,
    2
  )
}

export function indexHtmlJs(projectTitle: string): string {
  const t = escapeHtml(projectTitle)
  return `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${t}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function packageJsonJs(schema: GeneratorSchema): string {
  const raw = schema.projectName.trim().replace(/\s+/g, '-').toLowerCase() || 'generated-admin'
  const name = /^[a-z0-9-]+$/.test(raw) ? raw : 'generated-admin'
  return JSON.stringify(
    {
      name,
      private: true,
      version: '0.0.1',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies: {
        '@ant-design/icons': '^5.5.1',
        antd: '^5.22.7',
        dayjs: '^1.11.13',
        react: '^18.3.1',
        'react-dom': '^18.3.1',
        'react-router-dom': '^6.28.0'
      },
      devDependencies: {
        '@vitejs/plugin-react': '^4.3.4',
        vite: '^5.4.11'
      }
    },
    null,
    2
  )
}

export function readmeJs(schema: GeneratorSchema): string {
  return generateProjectReadme(schema)
}
