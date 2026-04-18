/** 导出后台主题预设（写入 schema，由 react-ts-antd 模板消费） */
export type ThemePresetId = 'business_clean' | 'dark_pro' | 'ecommerce_ops'

/** 生成结果默认界面语言（与生成器控制台语言联动） */
export type GeneratorLocale = 'zh' | 'en'

/** 侧栏：一级平铺 single | 二级折叠分组 double | 分组下平铺（恒展开）mix；兼容旧 flat/grouped */
export type NavMode = 'single' | 'double' | 'mix' | 'flat' | 'grouped'

/** 可选主题变量（覆盖 preset 对应 token） */
export type GeneratorThemeTokens = {
  primaryColor?: string
  backgroundColor?: string
  cardColor?: string
  textColor?: string
}

export type FrontendStackCode =
  | 'react-ts-antd'
  | 'react-js-antd'
  | 'vue3-ts-element-plus'
  | 'vue3-js-element-plus'

export type GeneratorFieldType = 'string' | 'number' | 'boolean' | 'enum' | 'date'

export type GeneratorFieldSchema = {
  label: string
  /** 英文展示名（写入导出 schema，生成页 en 优先） */
  label_en?: string
  key: string
  type: GeneratorFieldType
  table: boolean
  form: boolean
  search: boolean
}

export type GeneratorModuleSchema = {
  name: string
  code: string
  builtIn: boolean
  fields: Array<GeneratorFieldSchema>
}

/** 业务分组：控制台配置与导出 schema 共用 */
export type GeneratorModuleGroupSchema = {
  name: string
  code: string
  modules: Array<GeneratorModuleSchema>
}

export type GeneratorSchema = {
  projectName: string
  frontendStack: FrontendStackCode
  groups: Array<GeneratorModuleGroupSchema>
  /** 后台 UI 主题预设（默认简洁商务风） */
  themePreset?: ThemePresetId
  /** 导出项目界面语言，默认 zh */
  locale?: GeneratorLocale
  /** 侧栏导航模式，默认 grouped（二级分组） */
  navMode?: NavMode
  /** 覆盖主题 token（可选） */
  themeTokens?: GeneratorThemeTokens
}

/** 旧版仅含平铺 modules 的 schema（导入/兼容用） */
export type LegacyFlatGeneratorSchema = {
  projectName: string
  frontendStack: FrontendStackCode
  modules: Array<GeneratorModuleSchema>
  themePreset?: ThemePresetId
  locale?: GeneratorLocale
  navMode?: NavMode
  themeTokens?: GeneratorThemeTokens
}
