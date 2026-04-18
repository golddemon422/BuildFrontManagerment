import {
  GENERIC_FALLBACK_RULE,
  MANAGEMENT_SCENARIO_RULES,
  RECOMMENDATION_RULES_VERSION
} from '../config/managementScenariosCatalog'
import { localizeRecommendedModule } from '../i18n/moduleCatalogEn'
import { SCENARIO_CATEGORY_LABEL_EN } from '../i18n/scenarioCategoryEn'
import type { GeneratorLocale } from '../types/generatorSchema'
import type {
  ManagementScenarioRule,
  MatchedKeywordDetail,
  RankedScenarioHit,
  RecommendModulesResult,
  RecommendedCatalogModule
} from '../types/moduleRecommendation'
import { getSuggestedGroupForCatalogModule } from './moduleGroupAssignment'

type MatchKind = MatchedKeywordDetail['matchKind']

export function normalizeProjectLabel(input: string): string {
  return input.trim().toLowerCase().replace(/\s+/g, '')
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  if (!m) return n
  if (!n) return m
  const row = new Array<number>(n + 1)
  for (let j = 0; j <= n; j++) row[j] = j
  for (let i = 1; i <= m; i++) {
    let prev = row[0]!
    row[0] = i
    for (let j = 1; j <= n; j++) {
      const tmp = row[j]!
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, prev + cost)
      prev = tmp
    }
  }
  return row[n]!
}

function fuzzyRatio(a: string, b: string): number {
  if (!a.length || !b.length) return 0
  const d = levenshtein(a, b)
  return 1 - d / Math.max(a.length, b.length)
}

function bestWindowFuzzyRatio(label: string, needle: string): number {
  if (needle.length > label.length) return fuzzyRatio(label, needle)
  let best = 0
  for (let len = Math.max(2, needle.length - 1); len <= Math.min(label.length, needle.length + 2); len++) {
    for (let i = 0; i + len <= label.length; i++) {
      const sub = label.slice(i, i + len)
      best = Math.max(best, fuzzyRatio(sub, needle))
    }
  }
  return Math.max(best, fuzzyRatio(label, needle))
}

function scoreOneTerm(
  label: string,
  raw: string,
  baseWeight: number
): { score: number; kind: MatchKind } {
  const t = normalizeProjectLabel(raw)
  if (!t || !label) return { score: 0, kind: 'substring' }

  if (label === t) return { score: baseWeight * 3.6, kind: 'exact' }
  if (label.startsWith(t)) return { score: baseWeight * 2.35, kind: 'substring' }
  if (label.includes(t)) {
    const lenBoost = Math.min(2.1, 1 + t.length * 0.04)
    return { score: baseWeight * lenBoost, kind: 'substring' }
  }

  if (t.length >= 2) {
    const r = bestWindowFuzzyRatio(label, t)
    if (r >= 0.78) return { score: baseWeight * 0.62, kind: 'fuzzy' }
    if (r >= 0.62) return { score: baseWeight * 0.42, kind: 'fuzzy' }
    if (r >= 0.52) return { score: baseWeight * 0.28, kind: 'fuzzy' }
  }

  return { score: 0, kind: 'substring' }
}

function collectScenarioScore(
  label: string,
  scenario: ManagementScenarioRule
): { score: number; hits: MatchedKeywordDetail[] } {
  if (!scenario.keywords.length) return { score: 0, hits: [] }

  let score = scenario.basePriority ?? 0
  const hits: MatchedKeywordDetail[] = []
  const seenTerm = new Set<string>()

  for (const kw of scenario.keywords) {
    const w = kw.weight ?? 1
    const terms = [kw.term, ...(kw.aliases ?? [])]
    for (const raw of terms) {
      const key = `${scenario.id}:${normalizeProjectLabel(raw)}`
      if (seenTerm.has(key)) continue
      const { score: s, kind } = scoreOneTerm(label, raw, w)
      if (s > 0) {
        seenTerm.add(key)
        score += s
        hits.push({ term: raw, scenarioId: scenario.id, contribution: s, matchKind: kind })
      }
    }
  }

  const distinctTerms = new Set(hits.map((h) => normalizeProjectLabel(h.term)))
  if (distinctTerms.size >= 2) score *= 1.14

  return { score, hits }
}

function mergeModuleLists(scenariosInOrder: ManagementScenarioRule[], max: number): RecommendedCatalogModule[] {
  const seen = new Set<string>()
  const out: RecommendedCatalogModule[] = []

  for (const sc of scenariosInOrder) {
    for (const mod of sc.modules) {
      if (seen.has(mod.code)) continue
      seen.add(mod.code)
      out.push({ ...mod, sourceScenarioId: sc.id })
      if (out.length >= max) return out
    }
  }
  return out
}

function padFromGeneric(mods: RecommendedCatalogModule[], min: number, max: number): RecommendedCatalogModule[] {
  const seen = new Set(mods.map((m) => m.code))
  const next = [...mods]
  for (const g of GENERIC_FALLBACK_RULE.modules) {
    if (next.length >= max) break
    if (seen.has(g.code)) continue
    seen.add(g.code)
    next.push({ ...g, sourceScenarioId: GENERIC_FALLBACK_RULE.id })
    if (next.length >= min && next.length >= max) break
  }
  return next.slice(0, max)
}

const SCORE_THRESHOLD = 1.22
const SECONDARY_SCENARIO_RATIO = 0.42
const TARGET_MIN = 8
const TARGET_MAX = 10

/**
 * 本地推荐引擎：加权、别名、模糊、多场景合并、通用兜底；结构化输出便于后续接 AI。
 */
export function recommendModulesByProjectName(projectName: string, locale: GeneratorLocale = 'zh'): RecommendModulesResult {
  const normalizedLabel = normalizeProjectLabel(projectName)

  const ranked: Array<{
    scenario: ManagementScenarioRule
    score: number
    hits: MatchedKeywordDetail[]
  }> = []
  const allHits: MatchedKeywordDetail[] = []

  for (const scenario of MANAGEMENT_SCENARIO_RULES) {
    const { score, hits } = collectScenarioScore(normalizedLabel, scenario)
    ranked.push({ scenario, score, hits })
    allHits.push(...hits)
  }

  ranked.sort((a, b) => b.score - a.score)
  const best = ranked[0]?.score ?? 0

  const useGenericOnly = !normalizedLabel || best < SCORE_THRESHOLD

  let modules: RecommendedCatalogModule[] = []
  let isGenericFallback = false
  let primaryScenarios: RankedScenarioHit[] = []

  if (useGenericOnly) {
    isGenericFallback = true
    modules = mergeModuleLists([GENERIC_FALLBACK_RULE], TARGET_MAX)
    primaryScenarios = [
      {
        scenarioId: GENERIC_FALLBACK_RULE.id,
        categoryLabel: GENERIC_FALLBACK_RULE.categoryLabel,
        category: GENERIC_FALLBACK_RULE.category,
        score: 0
      }
    ]
  } else {
    const cutoff = Math.max(SCORE_THRESHOLD * 0.85, best * SECONDARY_SCENARIO_RATIO)
    const picked = ranked.filter((r) => r.score >= cutoff).map((r) => r.scenario)

    const dedupPick: ManagementScenarioRule[] = []
    const seenId = new Set<string>()
    for (const sc of picked) {
      if (seenId.has(sc.id)) continue
      seenId.add(sc.id)
      dedupPick.push(sc)
    }

    modules = mergeModuleLists(dedupPick, TARGET_MAX)
    if (modules.length < TARGET_MIN) {
      modules = padFromGeneric(modules, TARGET_MIN, TARGET_MAX)
    }

    primaryScenarios = ranked
      .filter((r) => r.score >= SCORE_THRESHOLD)
      .slice(0, 3)
      .map((r) => ({
        scenarioId: r.scenario.id,
        categoryLabel: r.scenario.categoryLabel,
        category: r.scenario.category,
        score: Number(r.score.toFixed(2))
      }))
  }

  const recognitionHint = (() => {
    if (locale === 'en') {
      if (!normalizedLabel) {
        return 'Project name is empty — showing general business module recommendations.'
      }
      if (isGenericFallback) {
        return 'No clear industry match — showing general business module recommendations.'
      }
      if (primaryScenarios.length === 1) {
        const cat =
          SCENARIO_CATEGORY_LABEL_EN[primaryScenarios[0].scenarioId] ?? primaryScenarios[0].categoryLabel
        return `Identified as: ${cat} admin`
      }
      if (primaryScenarios.length > 1) {
        const labels = primaryScenarios.map(
          (p) => SCENARIO_CATEGORY_LABEL_EN[p.scenarioId] ?? p.categoryLabel
        )
        return `Identified as: ${labels.join(', ')} (merged module candidates)`
      }
      return 'Recommended modules based on your project name'
    }

    if (!normalizedLabel) {
      return '未填写项目名称：已为你展示「通用业务模块推荐」'
    }
    if (isGenericFallback) {
      return '未识别到明确行业：已为你展示「通用业务模块推荐」'
    }
    if (primaryScenarios.length === 1) {
      return `已识别为${primaryScenarios[0].categoryLabel}管理系统`
    }
    if (primaryScenarios.length > 1) {
      return `已识别为：${primaryScenarios.map((p) => p.categoryLabel).join('、')}相关场景（已合并模块候选）`
    }
    return '根据项目名称，为你推荐以下业务模块'
  })()

  const modulesWithGroups: RecommendedCatalogModule[] = modules.map((m) => {
    const g = getSuggestedGroupForCatalogModule(m)
    return { ...m, suggestedGroupCode: g.suggestedGroupCode, suggestedGroupName: g.suggestedGroupName }
  })

  const localizedModules: RecommendedCatalogModule[] =
    locale === 'en' ? modulesWithGroups.map((m) => localizeRecommendedModule(m, 'en')) : modulesWithGroups

  return {
    engine: 'local-rules',
    version: RECOMMENDATION_RULES_VERSION,
    projectNameRaw: projectName,
    normalizedLabel,
    primaryScenarios,
    matchedKeywords: allHits.sort((a, b) => b.contribution - a.contribution),
    modules: localizedModules,
    isGenericFallback,
    recognitionHint
  }
}
