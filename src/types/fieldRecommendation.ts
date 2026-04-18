import type { GeneratorFieldSchema } from './generatorSchema'

/** 主匹配方式（不含场景补充） */
export type FieldRecommendationMatchKind = 'module-code' | 'module-name' | 'generic'

export type RecommendFieldsResult = {
  /** 当前模块展示名 */
  moduleName: string
  /** 归一化后的模块 code */
  moduleCode: string
  /** 推荐字段（已去重合并场景补充） */
  fields: GeneratorFieldSchema[]
  /** 主匹配方式 */
  matchKind: FieldRecommendationMatchKind
  /**
   * 面向用户的来源说明，例如：
   * 「模块专属模板」「名称识别模板」「通用兜底模板」「… · 已结合项目名称补充推荐」
   */
  sourceLabel: string
  /** 内部规则 id / 模板键，便于排查 */
  sourceDetail?: string
  /** 是否在主模板基础上合并了项目名称场景字段 */
  scenarioSupplementApplied: boolean
}
