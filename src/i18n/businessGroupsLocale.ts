import { CANONICAL_BUSINESS_GROUPS } from '../config/businessGroupCatalog'
import type { GeneratorLocale } from '../types/generatorSchema'

/** CANONICAL_BUSINESS_GROUPS code → English label */
export const BUSINESS_GROUP_NAME_EN: Record<string, string> = {
  product_center: 'Product hub',
  order_center: 'Orders',
  inventory_center: 'Inventory',
  customer_center: 'Customer hub',
  edu_center: 'Academic',
  system_settings: 'System settings',
  misc: 'Other'
}

export function localizeBusinessGroupName(code: string, zhName: string, locale: GeneratorLocale): string {
  if (locale !== 'en') return zhName
  return BUSINESS_GROUP_NAME_EN[code] ?? zhName
}

export function getBusinessGroupSelectOptions(locale: GeneratorLocale) {
  return CANONICAL_BUSINESS_GROUPS.map((g) => ({
    label: localizeBusinessGroupName(g.code, g.name, locale),
    value: g.code
  }))
}
