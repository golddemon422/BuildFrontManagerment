/** 与 `src/generated/schema.json` 结构对齐，便于在 TypeScript 中安全访问 */
export function generatedSchemaTypesTs(): string {
  return `export type GenFieldType = 'string' | 'number' | 'boolean' | 'enum' | 'date'

export type GenThemePresetId = 'business_clean' | 'dark_pro' | 'ecommerce_ops'

export type GenLocale = 'zh' | 'en'

export type GenNavMode = 'single' | 'double' | 'mix' | 'flat' | 'grouped'

export interface GenThemeTokens {
  primaryColor?: string
  backgroundColor?: string
  cardColor?: string
  textColor?: string
}

export interface GenFieldSchema {
  label: string
  /** 英文展示名（可选，与 schema.locale=en 或双语导出配合） */
  label_en?: string
  key: string
  type: GenFieldType
  table: boolean
  form: boolean
  search: boolean
}

export interface GenModuleSchema {
  name: string
  code: string
  builtIn: boolean
  fields: GenFieldSchema[]
}

export interface GenModuleGroupSchema {
  name: string
  code: string
  modules: GenModuleSchema[]
}

export interface GenSchema {
  projectName: string
  frontendStack: string
  /** 界面语言 */
  locale?: GenLocale
  /** 侧栏：一级平铺 / 二级分组 */
  navMode?: GenNavMode
  /** 后台主题预设 */
  themePreset?: GenThemePresetId
  /** 覆盖主题 token */
  themeTokens?: GenThemeTokens
  /** 新版：业务分组 + 模块（二级菜单）；空数组时回退读 modules */
  groups?: GenModuleGroupSchema[]
  /** 旧版兼容：仅平铺模块 */
  modules?: GenModuleSchema[]
}

/** 表格行：业务字段 + 内部稳定行键 */
export type GenTableRow = Record<string, unknown> & { __rowId: string }
`
}
