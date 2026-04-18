/** 根节点主题 class + CSS 变量，与 schema.themePreset / themeTokens 对齐 */
export function vueThemeApplyTs(): string {
  return `import schema from '../generated/schema.json'
import type { GenSchema, GenThemePresetId } from '../types/generated-schema'

const DATA = schema as GenSchema

export function resolveThemePresetId(raw?: string): GenThemePresetId {
  if (raw === 'dark_pro' || raw === 'ecommerce_ops' || raw === 'business_clean') return raw
  return 'business_clean'
}

/** 挂载前调用：Dark + Element 变量覆盖 */
export function applyRootTheme(): void {
  const id = resolveThemePresetId(DATA.themePreset)
  const root = document.documentElement
  const dark = id === 'dark_pro'
  root.classList.toggle('dark', dark)

  const tk = DATA.themeTokens
  if (tk?.primaryColor) {
    root.style.setProperty('--ep-color-primary', tk.primaryColor)
  }
  if (id === 'ecommerce_ops' && !tk?.primaryColor) {
    root.style.setProperty('--ep-color-primary', '#fa541c')
  }
  if (id === 'business_clean' && !tk?.primaryColor && !dark) {
    root.style.setProperty('--ep-color-primary', '#1677ff')
  }

  if (dark) {
    root.style.setProperty('--ep-bg-color-page', '#0b0e12')
    root.style.setProperty('--ep-bg-color', '#141920')
    if (tk?.backgroundColor) root.style.setProperty('--ep-bg-color-page', tk.backgroundColor)
    if (tk?.cardColor) root.style.setProperty('--ep-bg-color', tk.cardColor)
    if (tk?.textColor) root.style.setProperty('--ep-text-color-primary', tk.textColor)
  } else {
    if (tk?.backgroundColor) root.style.setProperty('--ep-bg-color-page', tk.backgroundColor)
    if (tk?.cardColor) root.style.setProperty('--ep-bg-color', tk.cardColor)
    if (tk?.textColor) root.style.setProperty('--ep-text-color-primary', tk.textColor)
  }
}
`
}

export function vueThemeApplyJs(): string {
  return vueThemeApplyTs()
    .replace(/import type \{ GenSchema, GenThemePresetId \} from '\.\.\/types\/generated-schema'\r?\n/, '')
    .replace(/const DATA = schema as GenSchema/, 'const DATA = schema')
    .replace(/: GenThemePresetId/g, '')
    .replace(': GenSchema', '')
    .replace('export function resolveThemePresetId(raw?: string)', 'export function resolveThemePresetId(raw)')
    .replace('export function applyRootTheme(): void', 'export function applyRootTheme()')
}
