import type { GeneratorSchema } from '../types/generatorSchema'
import { computeEnglishFieldLabel, displayFieldLabel } from './fieldSeedLabelsEn'
import { localizeBusinessGroupName } from './businessGroupsLocale'
import { localizeModuleName } from './moduleCatalogEn'

/** 为各字段补充 label_en（在「尚未英文化 label」前调用，基于中文种子推断） */
export function enrichSchemaWithLabelEn(schema: GeneratorSchema): GeneratorSchema {
  return {
    ...schema,
    groups: schema.groups.map((g) => ({
      ...g,
      modules: g.modules.map((m) => ({
        ...m,
        fields: m.fields.map((f) => {
          if (f.label_en && String(f.label_en).trim()) return f
          const en = computeEnglishFieldLabel(m.code, f.key, f.label)
          return en ? { ...f, label_en: en } : { ...f }
        })
      }))
    }))
  }
}

/**
 * 当 schema.locale 为 en 时，在归一化结果上套用内置英文目录（分组/模块/字段 label），
 * 便于 Result 页预览与 ZIP 内 schema 与英文界面一致；未命中目录时保留原文。
 * label_en 在 enrich 阶段已尽量补齐。
 */
export function applyEnglishCatalogToSchema(schema: GeneratorSchema): GeneratorSchema {
  return {
    ...schema,
    groups: schema.groups.map((g) => ({
      ...g,
      name: localizeBusinessGroupName(g.code, g.name, 'en'),
      modules: g.modules.map((m) => ({
        ...m,
        name: localizeModuleName(m.code, m.name, 'en'),
        fields: m.fields.map((f) => {
          const newLabel = displayFieldLabel(m.code, f.key, f.label, 'en')
          const en =
            f.label_en ||
            computeEnglishFieldLabel(m.code, f.key, f.label) ||
            (newLabel !== f.label ? newLabel : undefined)
          return {
            ...f,
            label: newLabel,
            ...(en ? { label_en: en } : {})
          }
        })
      }))
    }))
  }
}
