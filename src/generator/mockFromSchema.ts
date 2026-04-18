import type { GeneratorFieldSchema, GeneratorModuleSchema, GeneratorSchema } from '../types/generatorSchema'
import { getFlatModules } from '../utils/schemaGroups'

function mockCell(
  f: GeneratorFieldSchema,
  rowIndex: number,
  locale: 'zh' | 'en'
): unknown {
  switch (f.type) {
    case 'string':
      return locale === 'en'
        ? rowIndex === 0
          ? `Sample-${f.key}`
          : `Demo-${rowIndex + 1}-${f.key}`
        : rowIndex === 0
          ? `示例-${f.key}`
          : `样例${rowIndex + 1}-${f.key}`
    case 'number':
      return rowIndex === 0 ? 100 : 200 + rowIndex
    case 'boolean':
      return rowIndex % 2 === 0
    case 'enum':
      return rowIndex === 0 ? 'opt1' : 'opt2'
    case 'date':
      return '2024-06-15'
    default:
      return null
  }
}

/** 为每个模块生成 2 行 mock，字段键来自 schema（仅 table 字段必有值，其余可按需） */
export function buildMockRowsByModule(schema: GeneratorSchema): Record<string, Record<string, unknown>[]> {
  const locale = schema.locale === 'en' ? 'en' : 'zh'
  const out: Record<string, Record<string, unknown>[]> = {}
  for (const m of getFlatModules(schema)) {
    const tableFields = m.fields.filter((f) => f.table && f.key.trim())
    if (!tableFields.length) {
      out[m.code] = []
      continue
    }
    const rows: Record<string, unknown>[] = []
    for (let i = 0; i < 2; i++) {
      const row: Record<string, unknown> = {}
      for (const f of tableFields) {
        row[f.key] = mockCell(f, i, locale)
      }
      rows.push(row)
    }
    out[m.code] = rows
  }
  return out
}

export function moduleByCode(modules: GeneratorModuleSchema[], code: string): GeneratorModuleSchema | undefined {
  return modules.find((m) => m.code === code)
}
