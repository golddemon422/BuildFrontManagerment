export function mainTsx(): string {
  return `import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import App from './App'
import schema from './generated/schema.json'
import type { GenSchema } from './types/generated-schema'
import { buildAntdTheme } from './config/themePresets'
import { getAppLocale } from './i18n/strings'
import 'antd/dist/reset.css'

const DATA = schema as GenSchema
const antdLocale = getAppLocale() === 'en' ? enUS : zhCN

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider locale={antdLocale} theme={buildAntdTheme(DATA.themePreset, DATA.themeTokens ?? null)}>
      <App />
    </ConfigProvider>
  </React.StrictMode>
)
`
}

export function viteEnvDts(): string {
  return `/// <reference types="vite/client" />

declare module '*.json' {
  const value: unknown
  export default value
}
`
}
