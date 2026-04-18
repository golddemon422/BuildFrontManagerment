import type { GeneratorLocale } from '../types/generatorSchema'
import type { RecommendedCatalogModule } from '../types/moduleRecommendation'
import { RECOMMENDED_SCENARIO_MODULES_EN } from './recommendedScenarioModulesEn'

/**
 * 推荐目录 / 内置模块在英文界面下的展示名（按 module code）。
 * 未命中时保留中文原文。
 */
export const MODULE_NAME_SUMMARY_EN: Record<string, { name: string; summary: string }> = {
  user: {
    name: 'User management',
    summary: 'Accounts, profiles, and enabled state—foundation for login and permissions.'
  },
  role: {
    name: 'Role management',
    summary: 'Roles and identifiers for “who can do what” access rules.'
  },
  product: {
    name: 'Product management',
    summary: 'Product master and sales status—a starting point for commerce backends.'
  },
  dept_generic: { name: 'Departments', summary: 'Org structure.' },
  employee_generic: { name: 'Employee records', summary: 'Directory summary.' },
  approval_generic: { name: 'Approvals', summary: 'Generic approval flows.' },
  announcement: { name: 'Announcements', summary: 'Broadcast messages.' },
  customer_generic: { name: 'Customer profiles', summary: 'Customer master data.' },
  asset_ledger_generic: { name: 'Asset ledger', summary: 'Asset numbers & status.' },
  report_hub: { name: 'Reports', summary: 'Report jobs.' },
  notification: { name: 'Notifications', summary: 'In-app messages.' },
  config_center: { name: 'Configuration', summary: 'Dictionary / parameters.' },
  audit_log: { name: 'Audit log', summary: 'Key activity trail.' },
  file_cabinet: { name: 'Files', summary: 'Attachments & access.' },
  dict_mgmt: { name: 'Dictionary', summary: 'Enum maintenance.' }
}

/** 推荐卡片 / 已选模块：按 code 解析英文标题与说明（内置种子 + 场景库合并）。 */
export function getEnglishModulePresentation(code: string): { name: string; summary: string } | undefined {
  return MODULE_NAME_SUMMARY_EN[code] ?? RECOMMENDED_SCENARIO_MODULES_EN[code]
}

export function localizeRecommendedModule(
  m: RecommendedCatalogModule,
  locale: GeneratorLocale
): RecommendedCatalogModule {
  if (locale !== 'en') return m
  const en = getEnglishModulePresentation(m.code)
  if (!en) return m
  return { ...m, name: en.name, summary: en.summary }
}

/** 已选模块 Tab / 标题：按 code 使用英文目录名，未覆盖则保留 schema 中文名 */
export function localizeModuleName(code: string, storedName: string, locale: GeneratorLocale): string {
  if (locale !== 'en') return storedName
  return getEnglishModulePresentation(code)?.name ?? storedName
}
