/** 导出项目：Ant Design 主题预设（常量配置） */
export function themePresetsConfigTs(): string {
  return `import type { ThemeConfig } from 'antd'
import { theme } from 'antd'
import type { GenThemeTokens } from '../types/generated-schema'

export type ThemePresetId = 'business_clean' | 'dark_pro' | 'ecommerce_ops'

export const DEFAULT_THEME_PRESET: ThemePresetId = 'business_clean'

export function resolveThemePresetId(raw?: string): ThemePresetId {
  if (raw === 'dark_pro' || raw === 'ecommerce_ops' || raw === 'business_clean') return raw
  return DEFAULT_THEME_PRESET
}

function mergeThemeTokens(base: ThemeConfig, tokens?: GenThemeTokens | null): ThemeConfig {
  if (!tokens) return base
  const out: ThemeConfig = {
    ...base,
    token: { ...base.token },
    components: base.components ? { ...base.components } : undefined
  }
  const tk = out.token ?? {}
  if (tokens.primaryColor) tk.colorPrimary = tokens.primaryColor
  if (tokens.backgroundColor) tk.colorBgLayout = tokens.backgroundColor
  if (tokens.textColor) tk.colorText = tokens.textColor
  if (tokens.cardColor) {
    tk.colorBgContainer = tokens.cardColor
    out.components = {
      ...out.components,
      Card: {
        ...out.components?.Card,
        colorBgContainer: tokens.cardColor
      }
    }
  }
  out.token = tk
  return out
}

/** 供 ConfigProvider 使用；tokens 来自 schema.themeTokens 可选覆盖 */
export function buildAntdTheme(presetRaw?: string, tokens?: GenThemeTokens | null): ThemeConfig {
  const id = resolveThemePresetId(presetRaw)

  if (id === 'dark_pro') {
    return mergeThemeTokens({
      algorithm: theme.darkAlgorithm,
      token: {
        colorPrimary: '#4c8dff',
        colorSuccess: '#49aa19',
        colorWarning: '#d89614',
        colorError: '#dc4446',
        colorBgLayout: '#0b0e12',
        colorBgContainer: '#141920',
        colorBorder: '#2f3540',
        colorText: '#e5eaf3',
        colorTextSecondary: 'rgba(229, 234, 243, 0.65)',
        colorTextTertiary: 'rgba(229, 234, 243, 0.45)',
        colorTextLightSolid: '#e5eaf3',
        borderRadiusLG: 12
      },
      components: {
        Layout: {
          bodyBg: '#0b0e12',
          headerBg: '#121722',
          siderBg: '#0f131a',
          headerColor: '#e5eaf3'
        },
        Card: {
          colorBgContainer: '#161c24',
          colorBorderSecondary: '#2a3140',
          colorTextHeading: '#e5eaf3'
        },
        Table: {
          headerBg: '#1a222c',
          headerColor: '#e5eaf3',
          colorText: '#e5eaf3',
          colorTextHeading: '#e5eaf3',
          rowHoverBg: 'rgba(76, 141, 255, 0.12)',
          borderColor: '#2f3540'
        },
        Input: {
          colorBgContainer: '#141920',
          colorBorder: '#2f3540',
          colorText: '#e5eaf3',
          hoverBorderColor: '#4c6aa0',
          activeBorderColor: '#4c8dff'
        },
        Form: {
          labelColor: 'rgba(229, 234, 243, 0.85)'
        },
        Menu: {
          itemSelectedBg: 'rgba(76, 141, 255, 0.22)',
          itemHoverBg: 'rgba(255, 255, 255, 0.08)',
          subMenuItemBg: 'transparent',
          itemColor: 'rgba(229, 234, 243, 0.88)',
          darkItemColor: 'rgba(229, 234, 243, 0.88)',
          darkItemHoverColor: '#e5eaf3',
          darkItemSelectedColor: '#e5eaf3'
        }
      }
    }, tokens)
  }

  if (id === 'ecommerce_ops') {
    return mergeThemeTokens({
      algorithm: theme.defaultAlgorithm,
      token: {
        colorPrimary: '#fa541c',
        colorSuccess: '#52c41a',
        colorWarning: '#faad14',
        colorBgLayout: '#f3f4f8',
        colorBgContainer: '#ffffff',
        borderRadiusLG: 12
      },
      components: {
        Layout: {
          bodyBg: '#f0f2f5',
          headerBg: '#ffffff',
          siderBg: '#fff5f0'
        },
        Table: {
          rowHoverBg: 'rgba(250, 84, 12, 0.04)'
        },
        Input: {
          colorBgContainer: '#ffffff',
          hoverBorderColor: '#ffb088',
          activeBorderColor: '#fa541c'
        },
        Card: {
          colorBgContainer: '#ffffff'
        },
        Menu: {
          itemSelectedBg: 'rgba(250, 84, 12, 0.12)',
          itemHoverBg: 'rgba(250, 84, 12, 0.06)'
        }
      }
    }, tokens)
  }

  return mergeThemeTokens({
    algorithm: theme.defaultAlgorithm,
    token: {
      colorPrimary: '#1677ff',
      colorBgLayout: '#f0f2f5',
      colorBgContainer: '#ffffff',
      borderRadiusLG: 12
    },
    components: {
      Layout: {
        bodyBg: '#f4f6f9',
        headerBg: '#ffffff',
        siderBg: '#f7f9fc'
      },
      Table: {
        rowHoverBg: 'rgba(22, 119, 255, 0.04)'
      },
      Input: {
        colorBgContainer: '#ffffff',
        hoverBorderColor: '#69b1ff',
        activeBorderColor: '#1677ff'
      },
      Card: {
        colorBgContainer: '#ffffff'
      },
      Menu: {
        itemSelectedBg: 'rgba(22, 119, 255, 0.12)',
        itemHoverBg: 'rgba(22, 119, 255, 0.06)'
      }
    }
  }, tokens)
}

export function layoutRootClassName(presetRaw?: string): string {
  const id = resolveThemePresetId(presetRaw)
  return \`admin-root admin-root--\${id}\`
}
`
}

/** react-js-antd：剥离 TS 类型，逻辑与 themePresets.ts 一致 */
export function themePresetsTemplateJs(): string {
  return themePresetsConfigTs()
    .replace(/import type \{ ThemeConfig \} from 'antd'\r?\n/, '')
    .replace(/import type \{ GenThemeTokens \} from '\.\.\/types\/generated-schema'\r?\n/, '')
    .replace(/export type ThemePresetId =[^\n]+\r?\n\r?\n/, '')
    .replace(
      /export const DEFAULT_THEME_PRESET: ThemePresetId =/,
      'export const DEFAULT_THEME_PRESET ='
    )
    .replace(/export function resolveThemePresetId\(raw\?: string\): ThemePresetId/g, 'export function resolveThemePresetId(raw)')
    .replace(
      /function mergeThemeTokens\(base: ThemeConfig, tokens\?: GenThemeTokens \| null\): ThemeConfig/g,
      'function mergeThemeTokens(base, tokens)'
    )
    .replace(/const out: ThemeConfig =/g, 'const out =')
    .replace(
      /export function buildAntdTheme\(presetRaw\?: string, tokens\?: GenThemeTokens \| null\): ThemeConfig/g,
      'export function buildAntdTheme(presetRaw, tokens)'
    )
    .replace(
      /export function layoutRootClassName\(presetRaw\?: string\): string/g,
      'export function layoutRootClassName(presetRaw)'
    )
    .replace(/: ThemeConfig/g, '')
}
