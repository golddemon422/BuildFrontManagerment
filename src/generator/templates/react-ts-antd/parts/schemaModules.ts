/** 导出项目中解析 schema 模块列表（兼容旧版平铺 modules） */
export function schemaModulesUtilTs(): string {
  return `import type { GenModuleSchema, GenSchema } from '../types/generated-schema'

/** 从分组结构或旧版 modules 取扁平模块列表 */
export function getFlatModulesFromSchema(data: GenSchema): GenModuleSchema[] {
  if (Array.isArray(data.groups) && data.groups.length > 0) {
    return data.groups.flatMap((g) => g.modules)
  }
  const legacy = data as GenSchema & { modules?: GenModuleSchema[] }
  return legacy.modules ?? []
}
`
}
