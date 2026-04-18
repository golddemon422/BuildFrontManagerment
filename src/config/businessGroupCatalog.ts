/**
 * 规范业务分组：推荐与 UI 展示优先使用这些名称，避免分组杂乱。
 * 顺序影响控制台折叠面板与 normalize 后的分组排序。
 */
export const CANONICAL_BUSINESS_GROUPS = [
  { code: 'product_center', name: '商品中心' },
  { code: 'order_center', name: '订单中心' },
  { code: 'inventory_center', name: '库存中心' },
  { code: 'customer_center', name: '客户中心' },
  { code: 'edu_center', name: '教务中心' },
  { code: 'system_settings', name: '系统设置' },
  { code: 'misc', name: '其他' }
] as const

export type CanonicalBusinessGroupCode = (typeof CANONICAL_BUSINESS_GROUPS)[number]['code']

const ORDER = new Map<string, number>(CANONICAL_BUSINESS_GROUPS.map((g, i) => [g.code, i]))

export function canonicalGroupOrderIndex(code: string): number {
  return ORDER.get(code) ?? 100
}

export function findCanonicalGroup(code: string): { code: string; name: string } | undefined {
  return CANONICAL_BUSINESS_GROUPS.find((g) => g.code === code) as { code: string; name: string } | undefined
}

/** 控制台「自定义模块」分组下拉等 */
export const BUSINESS_GROUP_SELECT_OPTIONS = CANONICAL_BUSINESS_GROUPS.map((g) => ({
  label: g.name,
  value: g.code
}))
