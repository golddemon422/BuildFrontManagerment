import { create } from 'zustand'
import type {
  FrontendStackCode,
  GeneratorLocale,
  GeneratorSchema,
  GeneratorFieldSchema,
  GeneratorFieldType,
  GeneratorModuleSchema,
  GeneratorThemeTokens,
  NavMode,
  ThemePresetId
} from '../types/generatorSchema'
import { BUILT_IN_MODULES } from '../constants/generatorConstants'
import { normalizeSchema } from '../utils/normalizeSchema'
import { recommendModulesByProjectName } from '../utils/recommendModules'
import type { RecommendModulesResult } from '../types/moduleRecommendation'
import {
  cloneGroupedSchema,
  ensureGroup,
  findModuleInSchema,
  getFlatModules,
  removeModuleFromAllGroups
} from '../utils/schemaGroups'
import { inferBusinessGroupForModule, resolveGroupMeta } from '../utils/moduleGroupAssignment'

const DEFAULT_FRONTEND_STACK: FrontendStackCode = 'react-ts-antd'

const createEmptySchema = (): GeneratorSchema => ({
  projectName: '',
  frontendStack: DEFAULT_FRONTEND_STACK,
  groups: [],
  themePreset: 'business_clean',
  locale: 'zh',
  navMode: 'double'
})

const cloneSchema = cloneGroupedSchema

const createSeedModule = (code: string): GeneratorModuleSchema | null => {
  const seed = BUILT_IN_MODULES.find((m) => m.code === code)
  if (!seed) return null
  return {
    name: seed.name,
    code: seed.code,
    builtIn: true,
    fields: seed.seedFields.map((f) => ({ ...f }))
  }
}

const createDefaultField = (): GeneratorFieldSchema => ({
  label: '',
  key: '',
  type: 'string',
  table: true,
  form: true,
  search: false
})

type GeneratorState = {
  draft: GeneratorSchema
  activeModuleCode: string | null
  generated: {
    schema: GeneratorSchema | null
    generatedAt: number | null
  }
  setProjectName: (name: string) => void
  setFrontendStack: (stack: FrontendStackCode) => void
  setThemePreset: (preset: ThemePresetId) => void
  setLocale: (locale: GeneratorLocale) => void
  setNavMode: (mode: NavMode) => void
  setThemeTokens: (tokens: GeneratorThemeTokens | undefined) => void
  toggleBuiltInModule: (moduleCode: string) => void
  addCustomModule: (name: string, code: string, initialFields?: GeneratorFieldSchema[], groupCode?: string) => void
  removeModule: (moduleCode: string) => void
  setActiveModuleCode: (moduleCode: string) => void
  upsertModuleName: (moduleCode: string, name: string) => void
  addField: (moduleCode: string, field?: Partial<GeneratorFieldSchema>) => void
  updateField: (moduleCode: string, fieldIndex: number, patch: Partial<GeneratorFieldSchema>) => void
  deleteField: (moduleCode: string, fieldIndex: number) => void
  generate: () => GeneratorSchema
  getModuleRecommendations: () => RecommendModulesResult
}

export const useGeneratorStore = create<GeneratorState>((set, get) => ({
  draft: createEmptySchema(),
  activeModuleCode: null,
  generated: { schema: null, generatedAt: null },

  setProjectName: (name) =>
    set((state) => {
      const prev = state.draft.projectName.trim()
      const next = name.trim()
      const projectIdentityChanged = prev !== next
      return {
        ...state,
        draft: {
          ...state.draft,
          projectName: name,
          groups: projectIdentityChanged ? [] : state.draft.groups,
          themePreset: state.draft.themePreset,
          locale: state.draft.locale,
          navMode: state.draft.navMode
        },
        activeModuleCode: projectIdentityChanged ? null : state.activeModuleCode
      }
    }),

  setFrontendStack: (stack) =>
    set((state) => ({
      ...state,
      draft: { ...state.draft, frontendStack: stack }
    })),

  setThemePreset: (preset) =>
    set((state) => ({
      ...state,
      draft: { ...state.draft, themePreset: preset }
    })),

  setLocale: (locale) =>
    set((state) => ({
      ...state,
      draft: { ...state.draft, locale }
    })),

  setNavMode: (navMode) =>
    set((state) => ({
      ...state,
      draft: { ...state.draft, navMode }
    })),

  setThemeTokens: (themeTokens) =>
    set((state) => ({
      ...state,
      draft: { ...state.draft, themeTokens }
    })),

  toggleBuiltInModule: (moduleCode) => {
    const seed = createSeedModule(moduleCode)
    if (!seed) return

    set((state) => {
      const next = cloneSchema(state.draft)
      const exists = findModuleInSchema(next, moduleCode)
      if (exists) {
        removeModuleFromAllGroups(next, moduleCode)
      } else {
        const meta = inferBusinessGroupForModule(seed)
        const g = ensureGroup(next, meta.code, meta.name)
        g.modules.push(seed)
      }

      const flat = getFlatModules(next)
      const activeExists = flat.some((m) => m.code === state.activeModuleCode)
      const nextActive = activeExists ? state.activeModuleCode : flat[0]?.code ?? null

      return {
        ...state,
        draft: next,
        activeModuleCode: nextActive
      }
    })
  },

  addCustomModule: (name, code, initialFields, groupCode) => {
    const normalizedCode = code.trim()
    const normalizedName = name.trim()
    if (!normalizedCode || !normalizedName) return

    set((state) => {
      const next = cloneSchema(state.draft)
      if (findModuleInSchema(next, normalizedCode)) return state

      const meta = resolveGroupMeta(groupCode)
      const g = ensureGroup(next, meta.code, meta.name)
      const fields =
        initialFields && initialFields.length > 0 ? initialFields.map((f) => ({ ...f })) : []

      g.modules.push({
        name: normalizedName,
        code: normalizedCode,
        builtIn: false,
        fields
      })

      return {
        ...state,
        draft: next,
        activeModuleCode: state.activeModuleCode ?? normalizedCode
      }
    })
  },

  removeModule: (moduleCode) => {
    set((state) => {
      const next = cloneSchema(state.draft)
      if (!removeModuleFromAllGroups(next, moduleCode)) return state
      const flat = getFlatModules(next)
      const nextActive = flat.some((m) => m.code === state.activeModuleCode)
        ? state.activeModuleCode
        : flat[0]?.code ?? null

      return {
        ...state,
        draft: next,
        activeModuleCode: nextActive
      }
    })
  },

  setActiveModuleCode: (moduleCode) => set((state) => ({ ...state, activeModuleCode: moduleCode })),

  upsertModuleName: (moduleCode, name) =>
    set((state) => {
      const next = cloneSchema(state.draft)
      const m = findModuleInSchema(next, moduleCode)
      if (!m) return state
      m.name = name.trim()
      return { ...state, draft: next }
    }),

  addField: (moduleCode, field) =>
    set((state) => {
      const next = cloneSchema(state.draft)
      const m = findModuleInSchema(next, moduleCode)
      if (!m) return state
      const nextField = { ...createDefaultField(), ...(field ?? {}) }

      if (!nextField.type) nextField.type = 'string' as GeneratorFieldType

      m.fields.push(nextField)
      return { ...state, draft: next }
    }),

  updateField: (moduleCode, fieldIndex, patch) =>
    set((state) => {
      const next = cloneSchema(state.draft)
      const m = findModuleInSchema(next, moduleCode)
      if (!m) return state
      const f = m.fields[fieldIndex]
      if (!f) return state

      m.fields[fieldIndex] = { ...f, ...patch }
      return { ...state, draft: next }
    }),

  deleteField: (moduleCode, fieldIndex) =>
    set((state) => {
      const next = cloneSchema(state.draft)
      const m = findModuleInSchema(next, moduleCode)
      if (!m) return state
      m.fields.splice(fieldIndex, 1)
      return { ...state, draft: next }
    }),

  generate: () => {
    const { draft } = get()
    const normalized = normalizeSchema(draft)
    set((state) => ({
      ...state,
      generated: { schema: normalized, generatedAt: Date.now() }
    }))
    return normalized
  },

  getModuleRecommendations: () =>
    recommendModulesByProjectName(get().draft.projectName, get().draft.locale ?? 'zh')
}))
