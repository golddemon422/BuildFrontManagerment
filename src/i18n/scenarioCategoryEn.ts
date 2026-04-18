import type { GeneratorLocale } from '../types/generatorSchema'

/** managementScenariosCatalog 中 scenario.id → 英文场景分类（用于 Tag） */
export const SCENARIO_CATEGORY_LABEL_EN: Record<string, string> = {
  education: 'Education',
  ecommerce: 'E-commerce / Shop',
  warehouse: 'Warehouse / Logistics',
  medical: 'Healthcare',
  hr: 'HR / Internal ops',
  finance: 'Finance / Billing',
  property: 'Property / Community',
  catering: 'F&B / Retail',
  crm: 'CRM / Customers',
  oa: 'OA / Collaboration',
  manufacturing: 'Manufacturing',
  government: 'Government / Public',
  itservice: 'IT / Ops',
  generic: 'General admin'
}

export function getScenarioCategoryLabel(
  scenarioId: string,
  zhLabel: string,
  locale: GeneratorLocale
): string {
  if (locale !== 'en') return zhLabel
  return SCENARIO_CATEGORY_LABEL_EN[scenarioId] ?? zhLabel
}
