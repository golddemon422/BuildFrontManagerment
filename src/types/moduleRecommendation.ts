import type { GeneratorFieldSchema } from './generatorSchema'

/** 单条推荐业务模块 */
export type RecommendedCatalogModule = {
  name: string
  code: string
  summary: string
  fields: GeneratorFieldSchema[]
  usesBuiltInSeed?: boolean
  /** 引擎合并后写入，用于排查 */
  sourceScenarioId?: string
  /** 推荐引擎给出的规范业务分组（用于控制台展示与落 schema） */
  suggestedGroupCode?: string
  suggestedGroupName?: string
}

export type ScenarioKeyword = {
  term: string
  weight?: number
  aliases?: string[]
}

export type ManagementScenarioCategory = string

export type ManagementScenarioRule = {
  id: string
  category: ManagementScenarioCategory
  /** 界面标签，如「教育类」 */
  categoryLabel: string
  description: string
  keywords: ScenarioKeyword[]
  modules: RecommendedCatalogModule[]
  basePriority?: number
}

export type MatchedKeywordDetail = {
  term: string
  scenarioId: string
  contribution: number
  matchKind: 'exact' | 'substring' | 'fuzzy'
}

export type RankedScenarioHit = {
  scenarioId: string
  categoryLabel: string
  category: string
  score: number
}

/** 本地 / 未来 AI 统一的推荐结果形态 */
export type RecommendModulesResult = {
  engine: 'local-rules'
  version: string
  projectNameRaw: string
  normalizedLabel: string
  primaryScenarios: RankedScenarioHit[]
  matchedKeywords: MatchedKeywordDetail[]
  modules: RecommendedCatalogModule[]
  isGenericFallback: boolean
  recognitionHint: string
}
