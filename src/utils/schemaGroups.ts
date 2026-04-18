import { CANONICAL_BUSINESS_GROUPS, canonicalGroupOrderIndex, findCanonicalGroup } from '../config/businessGroupCatalog'
import type {
  GeneratorModuleGroupSchema,
  GeneratorModuleSchema,
  GeneratorSchema,
  LegacyFlatGeneratorSchema
} from '../types/generatorSchema'
import { inferBusinessGroupForModule } from './moduleGroupAssignment'

export function isLegacyFlatSchema(input: unknown): input is LegacyFlatGeneratorSchema {
  if (!input || typeof input !== 'object') return false
  const o = input as Record<string, unknown>
  if (!Array.isArray(o.modules)) return false
  if (!Array.isArray(o.groups)) return true
  const totalInGroups = (o.groups as { modules?: unknown[] }[]).reduce(
    (n, g) => n + (Array.isArray(g.modules) ? g.modules.length : 0),
    0
  )
  /** 同时存在 modules 与空 groups 时，按旧版平铺迁移 */
  return totalInGroups === 0
}

/** 全量模块（跨分组），顺序为分组顺序后接模块顺序 */
export function getFlatModules(schema: GeneratorSchema): GeneratorModuleSchema[] {
  return schema.groups.flatMap((g) => g.modules)
}

export function getTotalModuleCount(schema: GeneratorSchema): number {
  return getFlatModules(schema).length
}

export function findModuleInSchema(schema: GeneratorSchema, moduleCode: string): GeneratorModuleSchema | undefined {
  for (const g of schema.groups) {
    const m = g.modules.find((x) => x.code === moduleCode)
    if (m) return m
  }
  return undefined
}

export function removeModuleFromAllGroups(schema: GeneratorSchema, moduleCode: string): boolean {
  let removed = false
  for (const g of schema.groups) {
    const idx = g.modules.findIndex((m) => m.code === moduleCode)
    if (idx >= 0) {
      g.modules.splice(idx, 1)
      removed = true
    }
  }
  return removed
}

export function ensureGroup(
  schema: GeneratorSchema,
  groupCode: string,
  groupName: string
): GeneratorModuleGroupSchema {
  const canon = findCanonicalGroup(groupCode)
  const resolvedName = canon?.name ?? (groupName.trim() || '未命名分组')
  const resolvedCode = canon?.code ?? (groupCode.trim() || 'misc')

  let g = schema.groups.find((x) => x.code === resolvedCode)
  if (!g) {
    g = { name: resolvedName, code: resolvedCode, modules: [] }
    schema.groups.push(g)
  } else if (canon && g.name !== canon.name) {
    g.name = canon.name
  }
  return g
}

/** 将平铺 modules 按规则拆入业务分组（用于旧数据迁移） */
export function migrateLegacyModulesToGroups(modules: GeneratorModuleSchema[]): GeneratorModuleGroupSchema[] {
  if (!modules.length) return []
  const buckets = new Map<string, GeneratorModuleGroupSchema>()

  for (const m of modules) {
    const { code, name } = inferBusinessGroupForModule(m)
    let g = buckets.get(code)
    if (!g) {
      g = { name, code, modules: [] }
      buckets.set(code, g)
    }
    g.modules.push({ ...m, fields: m.fields.map((f) => ({ ...f })) })
  }

  return sortGroupsCanonical(Array.from(buckets.values()))
}

export function sortGroupsCanonical(groups: GeneratorModuleGroupSchema[]): GeneratorModuleGroupSchema[] {
  return [...groups].sort((a, b) => {
    const oa = canonicalGroupOrderIndex(a.code)
    const ob = canonicalGroupOrderIndex(b.code)
    if (oa !== ob) return oa - ob
    return a.name.localeCompare(b.name, 'zh-CN')
  })
}

/** 跨分组 code 去重：保留规范排序靠前分组中的第一条 */
export function dedupeModulesAcrossGroups(groups: GeneratorModuleGroupSchema[]): GeneratorModuleGroupSchema[] {
  const sorted = sortGroupsCanonical(
    groups.map((g) => ({
      name: g.name.trim(),
      code: g.code.trim(),
      modules: g.modules.map((m) => ({
        ...m,
        name: m.name.trim(),
        code: m.code.trim(),
        fields: m.fields.map((f) => ({ ...f }))
      }))
    }))
  )
  const seen = new Set<string>()
  for (const g of sorted) {
    g.modules = g.modules.filter((m) => {
      if (!m.code || seen.has(m.code)) return false
      seen.add(m.code)
      return true
    })
  }
  return sorted
}

/**
 * 去重后可能产生空分组；用于写入最终 schema 时去掉空分组，
 * 但若整个项目无任何模块则保留空数组。
 */
export function pruneEmptyGroups(groups: GeneratorModuleGroupSchema[]): GeneratorModuleGroupSchema[] {
  return groups.filter((g) => g.modules.length > 0)
}

export function cloneGroupedSchema(schema: GeneratorSchema): GeneratorSchema {
  return {
    projectName: schema.projectName,
    frontendStack: schema.frontendStack,
    themePreset: schema.themePreset,
    locale: schema.locale,
    navMode: schema.navMode,
    themeTokens: schema.themeTokens ? { ...schema.themeTokens } : undefined,
    groups: schema.groups.map((g) => ({
      name: g.name,
      code: g.code,
      modules: g.modules.map((m) => ({
        name: m.name,
        code: m.code,
        builtIn: m.builtIn,
        fields: m.fields.map((f) => ({ ...f }))
      }))
    }))
  }
}

/** 将任意输入转为带 groups 的工作态 schema（不排序字段） */
export function coerceToGroupedSchema(input: GeneratorSchema | LegacyFlatGeneratorSchema): GeneratorSchema {
  if (isLegacyFlatSchema(input)) {
    return {
      projectName: input.projectName,
      frontendStack: input.frontendStack,
      themePreset: input.themePreset,
      locale: input.locale,
      navMode: input.navMode,
      themeTokens: input.themeTokens,
      groups: migrateLegacyModulesToGroups(input.modules)
    }
  }
  return cloneGroupedSchema(input as GeneratorSchema)
}

export function emptyGroupedSchema(
  projectName: string,
  frontendStack: GeneratorSchema['frontendStack']
): GeneratorSchema {
  return { projectName, frontendStack, groups: [] }
}

/** 默认自定义模块分组 */
export const DEFAULT_CUSTOM_MODULE_GROUP = CANONICAL_BUSINESS_GROUPS.find((g) => g.code === 'misc')!
