import type { GeneratorSchema } from '../../../../types/generatorSchema'
import { escapeHtmlForVueProject } from '../../vueElementPlaceholderApp'

export function vuePackageJson(schema: GeneratorSchema, isTs: boolean): string {
  const raw = schema.projectName.trim().replace(/\s+/g, '-').toLowerCase() || 'vue-admin'
  const name = /^[a-z0-9-]+$/.test(raw) ? raw : 'vue-admin'
  const scripts = isTs
    ? { dev: 'vite', build: 'vue-tsc --noEmit && vite build', preview: 'vite preview' }
    : { dev: 'vite', build: 'vite build', preview: 'vite preview' }
  return JSON.stringify(
    {
      name,
      private: true,
      version: '0.0.1',
      type: 'module',
      scripts,
      dependencies: {
        '@element-plus/icons-vue': '^2.3.1',
        'dayjs': '^1.11.13',
        'element-plus': '^2.8.8',
        vue: '^3.5.13',
        'vue-router': '^4.4.5'
      },
      devDependencies: {
        '@vitejs/plugin-vue': '^5.2.1',
        vite: '^5.4.11',
        ...(isTs
          ? { typescript: '~5.6.3', 'vue-tsc': '^2.1.10' }
          : {})
      }
    },
    null,
    2
  )
}

export function vueViteConfig(isTs: boolean): { filename: string; content: string } {
  const name = isTs ? 'vite.config.ts' : 'vite.config.js'
  const body = `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: { port: ${isTs ? '5174' : '5175'}, open: false }
})
`
  return { filename: name, content: body }
}

export function vueIndexHtml(schema: GeneratorSchema, isTs: boolean): string {
  const lang = schema.locale === 'en' ? 'en' : 'zh-CN'
  const title = escapeHtmlForVueProject(schema.projectName.trim() || (schema.locale === 'en' ? 'Admin' : '管理后台'))
  const src = isTs ? '/src/main.ts' : '/src/main.js'
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="${src}"></script>
  </body>
</html>
`
}

export function vueTsconfigJson(): string {
  return JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'bundler',
        strict: true,
        jsx: 'preserve',
        resolveJsonModule: true,
        lib: ['ES2022', 'DOM'],
        skipLibCheck: true,
        types: ['vite/client'],
        noEmit: true
      },
      include: ['src/**/*.ts', 'src/**/*.vue']
    },
    null,
    2
  )
}

export function vueJsconfigJson(): string {
  return JSON.stringify(
    {
      compilerOptions: {
        baseUrl: '.',
        paths: { '@/*': ['src/*'] },
        module: 'ESNext',
        moduleResolution: 'bundler',
        target: 'ES2022',
        checkJs: false,
        resolveJsonModule: true
      },
      include: ['src/**/*', 'vite.config.js']
    },
    null,
    2
  )
}
