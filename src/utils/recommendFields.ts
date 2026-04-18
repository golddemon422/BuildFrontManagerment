import {
  FIELD_TEMPLATES_BY_MODULE_CODE,
  GENERIC_FALLBACK_FIELDS,
  MODULE_CODE_TEMPLATE_ALIASES,
  NAME_FIELD_MATCH_RULES_FLAT,
  PROJECT_SCENARIO_SUPPLEMENT_RULES,
  type NameFieldMatchRow
} from '../config/fieldTemplates'
import type { RecommendFieldsResult } from '../types/fieldRecommendation'
import type { GeneratorFieldSchema, GeneratorLocale } from '../types/generatorSchema'

function normalizeModuleCode(code: string): string {
  return code.trim().toLowerCase().replace(/-/g, '_')
}

function cloneField(f: GeneratorFieldSchema): GeneratorFieldSchema {
  return {
    label: f.label,
    key: f.key,
    type: f.type,
    table: f.table,
    form: f.form,
    search: f.search
  }
}

function cloneFields(list: GeneratorFieldSchema[]): GeneratorFieldSchema[] {
  return list.map(cloneField)
}

function resolveTemplateKey(code: string): string | null {
  const n = normalizeModuleCode(code)
  if (FIELD_TEMPLATES_BY_MODULE_CODE[n]?.length) return n
  const aliasTarget = MODULE_CODE_TEMPLATE_ALIASES[n]
  if (aliasTarget && FIELD_TEMPLATES_BY_MODULE_CODE[aliasTarget]?.length) return aliasTarget
  return null
}

function matchByModuleName(moduleName: string): NameFieldMatchRow | null {
  const name = moduleName.trim()
  if (!name) return null
  for (const row of NAME_FIELD_MATCH_RULES_FLAT) {
    if (name.includes(row.fragment)) return row
  }
  return null
}

function mergeScenarioSupplements(
  projectName: string | undefined,
  base: GeneratorFieldSchema[]
): { fields: GeneratorFieldSchema[]; applied: boolean } {
  const p = projectName?.trim() ?? ''
  if (!p) return { fields: base, applied: false }

  const seen = new Set(base.map((f) => f.key))
  const extras: GeneratorFieldSchema[] = []

  for (const rule of PROJECT_SCENARIO_SUPPLEMENT_RULES) {
    if (!rule.keywords.some((kw) => p.includes(kw))) continue
    for (const ef of rule.fields) {
      if (seen.has(ef.key)) continue
      seen.add(ef.key)
      extras.push(cloneField(ef))
    }
  }

  if (!extras.length) return { fields: base, applied: false }
  return { fields: [...base.map(cloneField), ...extras], applied: true }
}

function buildSourceLabel(
  matchKind: RecommendFieldsResult['matchKind'],
  scenarioSupplementApplied: boolean,
  locale: GeneratorLocale
): string {
  if (locale === 'en') {
    const base =
      matchKind === 'module-code'
        ? 'Module template (matched by module code)'
        : matchKind === 'module-name'
          ? 'Name-based template (matched by module title)'
          : 'Generic fallback (no specific rule matched)'
    return scenarioSupplementApplied ? `${base} · project name used for extra suggestions` : base
  }

  const base =
    matchKind === 'module-code'
      ? '模块专属模板（按模块标识）'
      : matchKind === 'module-name'
        ? '名称识别模板（按模块名称）'
        : '通用兜底模板（未命中专属规则）'

  return scenarioSupplementApplied ? `${base} · 已结合项目名称补充推荐` : base
}

export type RecommendFieldsInput = {
  moduleName: string
  moduleCode: string
  projectName?: string
  locale?: GeneratorLocale
}

/**
 * 为单个模块生成推荐字段：
 * 1) 模块 code（含别名）→ 专属模板
 * 2) 模块名称片段（越长越优先）→ 名称模板
 * 3) 通用兜底
 * 4) 再按项目名称关键字追加场景字段（去重，不覆盖）
 */
export function recommendFieldsForModule(input: RecommendFieldsInput): RecommendFieldsResult {
  const locale = input.locale ?? 'zh'
  const moduleName = input.moduleName.trim()
  const normalizedCode = normalizeModuleCode(input.moduleCode)
  const projectName = input.projectName

  const templateKey = resolveTemplateKey(input.moduleCode)
  if (templateKey) {
    const raw = cloneFields(FIELD_TEMPLATES_BY_MODULE_CODE[templateKey]!)
    const merged = mergeScenarioSupplements(projectName, raw)
    return {
      moduleName: input.moduleName,
      moduleCode: normalizedCode,
      fields: merged.fields,
      matchKind: 'module-code',
      sourceLabel: buildSourceLabel('module-code', merged.applied, locale),
      sourceDetail: templateKey,
      scenarioSupplementApplied: merged.applied
    }
  }

  const nameHit = matchByModuleName(moduleName)
  if (nameHit) {
    const raw = cloneFields(nameHit.fields)
    const merged = mergeScenarioSupplements(projectName, raw)
    return {
      moduleName: input.moduleName,
      moduleCode: normalizedCode,
      fields: merged.fields,
      matchKind: 'module-name',
      sourceLabel: buildSourceLabel('module-name', merged.applied, locale),
      sourceDetail: nameHit.id,
      scenarioSupplementApplied: merged.applied
    }
  }

  const raw = cloneFields(GENERIC_FALLBACK_FIELDS)
  const merged = mergeScenarioSupplements(projectName, raw)
  return {
    moduleName: input.moduleName,
    moduleCode: normalizedCode,
    fields: merged.fields,
    matchKind: 'generic',
    sourceLabel: buildSourceLabel('generic', merged.applied, locale),
    sourceDetail: 'generic-fallback',
    scenarioSupplementApplied: merged.applied
  }
}
