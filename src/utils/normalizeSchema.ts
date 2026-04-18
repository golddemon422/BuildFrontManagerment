import type {
  GeneratorSchema,
  GeneratorLocale,
  LegacyFlatGeneratorSchema,
  NavMode,
  ThemePresetId
} from '../types/generatorSchema'
import { applyEnglishCatalogToSchema, enrichSchemaWithLabelEn } from '../i18n/schemaCatalogLocale'
import {
  cloneGroupedSchema,
  coerceToGroupedSchema,
  dedupeModulesAcrossGroups,
  isLegacyFlatSchema,
  pruneEmptyGroups,
  sortGroupsCanonical
} from './schemaGroups'

function coerceThemePreset(v: unknown): ThemePresetId {
  if (v === 'dark_pro' || v === 'ecommerce_ops' || v === 'business_clean') return v
  return 'business_clean'
}

function coerceLocale(v: unknown): GeneratorLocale {
  return v === 'en' ? 'en' : 'zh'
}

function coerceNavMode(v: unknown): NavMode {
  if (v === 'single' || v === 'double' || v === 'mix') return v
  if (v === 'flat') return 'single'
  if (v === 'grouped') return 'double'
  return 'double'
}

export function normalizeSchema(raw: GeneratorSchema | LegacyFlatGeneratorSchema): GeneratorSchema {
  const base = isLegacyFlatSchema(raw) ? coerceToGroupedSchema(raw) : cloneGroupedSchema(raw)

  let groups = dedupeModulesAcrossGroups(base.groups)
  groups = sortGroupsCanonical(pruneEmptyGroups(groups))

  for (const g of groups) {
    for (const m of g.modules) {
      m.fields = m.fields.map((f) => {
        const labelEn =
          f.label_en != null && String(f.label_en).trim() ? String(f.label_en).trim() : undefined
        return {
          ...f,
          key: f.key.trim(),
          label: f.label.trim(),
          ...(labelEn ? { label_en: labelEn } : {})
        }
      })
      m.fields.sort((a, b) => a.key.localeCompare(b.key))
    }
    g.modules.sort((a, b) => {
      if (a.builtIn !== b.builtIn) return a.builtIn ? -1 : 1
      return a.code.localeCompare(b.code)
    })
  }

  const src = base as GeneratorSchema

  const locale = coerceLocale(src.locale)

  let normalized: GeneratorSchema = {
    projectName: base.projectName.trim(),
    frontendStack: base.frontendStack,
    groups,
    themePreset: coerceThemePreset(src.themePreset),
    locale,
    navMode: coerceNavMode(src.navMode),
    themeTokens: src.themeTokens && typeof src.themeTokens === 'object' ? { ...src.themeTokens } : undefined
  }

  normalized = enrichSchemaWithLabelEn(normalized)
  return locale === 'en' ? applyEnglishCatalogToSchema(normalized) : normalized
}
