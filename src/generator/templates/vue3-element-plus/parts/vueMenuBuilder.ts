/** 预计算菜单树与图标（与 React MainLayout 对齐） */
export function vueMenuBuilderTs(): string {
  return `import schema from '../generated/schema.json'
import type { GenSchema, GenModuleSchema } from '../types/generated-schema'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { assignUniqueIconNamesFromCodes, HOME_ICON } from '../config/menuIcons'

const DATA = schema as GenSchema

export function buildAdminMenu() {
  const groups = (DATA.groups ?? []).filter((g) => g.modules.length > 0)
  const flatMods = getFlatModulesFromSchema(DATA)
  const navMode = String(DATA.navMode ?? 'double')
  const isSingle = navMode === 'single' || navMode === 'flat'
  const isMix = navMode === 'mix'
  const isDouble = navMode === 'double' || navMode === 'grouped'
  const navFlat = isSingle || groups.length <= 1
  const useMixMenu = isMix && groups.length > 1
  const useSubMenu = isDouble && !useMixMenu && groups.length > 1

  const iconParts: { code: string; label: string }[] = []
  if (navFlat || groups.length <= 1) {
    flatMods.forEach((m) => iconParts.push({ code: m.code, label: m.name }))
  } else if (useMixMenu) {
    for (const g of groups) {
      for (const m of g.modules) iconParts.push({ code: m.code, label: m.name })
    }
  } else {
    for (const g of groups) {
      iconParts.push({ code: 'g:' + g.code, label: g.name })
      for (const m of g.modules) iconParts.push({ code: m.code, label: m.name })
    }
  }

  const slotIcons = assignUniqueIconNamesFromCodes(iconParts)
  const modPath = (code: string) => '/m/' + encodeURIComponent(code)

  const flatMenu: { kind: 'mod'; path: string; mod: GenModuleSchema; icon: string }[] = []
  if (navFlat || groups.length <= 1) {
    let i = 0
    flatMods.forEach((m) => {
      flatMenu.push({ kind: 'mod', path: modPath(m.code), mod: m, icon: slotIcons[i++] })
    })
  }

  const mixGroups: Array<{
    code: string
    name: string
    items: Array<GenModuleSchema & { icon: string }>
  }> = []
  if (useMixMenu) {
    let i = 0
    for (const g of groups) {
      mixGroups.push({
        code: g.code,
        name: g.name,
        items: g.modules.map((m) => ({ ...m, icon: slotIcons[i++] }))
      })
    }
  }

  const subGroups: Array<{
    code: string
    name: string
    groupIcon: string
    modules: Array<GenModuleSchema & { icon: string }>
  }> = []
  if (useSubMenu) {
    let i = 0
    for (const g of groups) {
      subGroups.push({
        code: g.code,
        name: g.name,
        groupIcon: slotIcons[i++],
        modules: g.modules.map((m) => ({ ...m, icon: slotIcons[i++] }))
      })
    }
  }

  return {
    DATA,
    brandTitle: (DATA.projectName || '').trim(),
    navFlat: navFlat || groups.length <= 1,
    useMixMenu,
    useSubMenu,
    flatMenu,
    mixGroups,
    subGroups,
    HOME_ICON,
    modPath
  }
}
`
}

export function vueMenuBuilderJs(): string {
  return `import schema from '../generated/schema.json'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { assignUniqueIconNamesFromCodes, HOME_ICON } from '../config/menuIcons'

const DATA = schema

export function buildAdminMenu() {
  const groups = (DATA.groups ?? []).filter((g) => g.modules.length > 0)
  const flatMods = getFlatModulesFromSchema(DATA)
  const navMode = String(DATA.navMode ?? 'double')
  const isSingle = navMode === 'single' || navMode === 'flat'
  const isMix = navMode === 'mix'
  const isDouble = navMode === 'double' || navMode === 'grouped'
  const navFlat = isSingle || groups.length <= 1
  const useMixMenu = isMix && groups.length > 1
  const useSubMenu = isDouble && !useMixMenu && groups.length > 1

  const iconParts = []
  if (navFlat || groups.length <= 1) {
    flatMods.forEach((m) => iconParts.push({ code: m.code, label: m.name }))
  } else if (useMixMenu) {
    for (const g of groups) {
      for (const m of g.modules) iconParts.push({ code: m.code, label: m.name })
    }
  } else {
    for (const g of groups) {
      iconParts.push({ code: 'g:' + g.code, label: g.name })
      for (const m of g.modules) iconParts.push({ code: m.code, label: m.name })
    }
  }

  const slotIcons = assignUniqueIconNamesFromCodes(iconParts)
  const modPath = (code) => '/m/' + encodeURIComponent(code)

  const flatMenu = []
  if (navFlat || groups.length <= 1) {
    let i = 0
    flatMods.forEach((m) => {
      flatMenu.push({ kind: 'mod', path: modPath(m.code), mod: m, icon: slotIcons[i++] })
    })
  }

  const mixGroups = []
  if (useMixMenu) {
    let i = 0
    for (const g of groups) {
      mixGroups.push({
        code: g.code,
        name: g.name,
        items: g.modules.map((m) => ({ ...m, icon: slotIcons[i++] }))
      })
    }
  }

  const subGroups = []
  if (useSubMenu) {
    let i = 0
    for (const g of groups) {
      subGroups.push({
        code: g.code,
        name: g.name,
        groupIcon: slotIcons[i++],
        modules: g.modules.map((m) => ({ ...m, icon: slotIcons[i++] }))
      })
    }
  }

  return {
    DATA,
    brandTitle: (DATA.projectName || '').trim(),
    navFlat: navFlat || groups.length <= 1,
    useMixMenu,
    useSubMenu,
    flatMenu,
    mixGroups,
    subGroups,
    HOME_ICON,
    modPath
  }
}
`
}
