import type { GeneratorSchema } from '../../../../types/generatorSchema'

export function packageJson(schema: GeneratorSchema): string {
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
        preview: 'vite preview',
        typecheck: 'tsc --noEmit'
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
        '@types/react': '^18.3.12',
        '@types/react-dom': '^18.3.1',
        '@vitejs/plugin-react': '^4.3.4',
        typescript: '~5.6.3',
        vite: '^5.4.11'
      }
    },
    null,
    2
  )
}
