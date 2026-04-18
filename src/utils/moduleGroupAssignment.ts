import { CANONICAL_BUSINESS_GROUPS, findCanonicalGroup } from '../config/businessGroupCatalog'
import type { GeneratorModuleSchema } from '../types/generatorSchema'
import type { RecommendedCatalogModule } from '../types/moduleRecommendation'

export type BusinessGroupRef = { code: string; name: string }

/** 内置 seed 模块默认归属 */
const BUILT_IN_GROUP: Record<string, BusinessGroupRef> = {
  user: { code: 'system_settings', name: '系统设置' },
  role: { code: 'system_settings', name: '系统设置' },
  product: { code: 'product_center', name: '商品中心' }
}

/** 推荐/目录中的模块 code → 规范分组 */
const KNOWN_MODULE_CODE_GROUP: Record<string, BusinessGroupRef> = {
  product_category: { code: 'product_center', name: '商品中心' },
  sku_mgmt: { code: 'product_center', name: '商品中心' },
  shop_mgmt: { code: 'product_center', name: '商品中心' },
  order_list: { code: 'order_center', name: '订单中心' },
  shipping_mgmt: { code: 'order_center', name: '订单中心' },
  return_after_sales: { code: 'order_center', name: '订单中心' },
  inventory_info: { code: 'inventory_center', name: '库存中心' },
  purchase_list: { code: 'inventory_center', name: '库存中心' },
  customer_review: { code: 'customer_center', name: '客户中心' },
  inbound: { code: 'inventory_center', name: '库存中心' },
  outbound: { code: 'inventory_center', name: '库存中心' },
  student_archive: { code: 'edu_center', name: '教务中心' },
  student_status: { code: 'edu_center', name: '教务中心' },
  student_number_info: { code: 'edu_center', name: '教务中心' },
  class_mgmt: { code: 'edu_center', name: '教务中心' },
  course_catalog: { code: 'edu_center', name: '教务中心' },
  teacher_mgmt: { code: 'edu_center', name: '教务中心' },
  exam_grade: { code: 'edu_center', name: '教务中心' },
  timetable_mgmt: { code: 'edu_center', name: '教务中心' },
  attendance_log: { code: 'edu_center', name: '教务中心' }
}

function matchKeywords(text: string, rules: Array<{ keys: string[]; ref: BusinessGroupRef }>): BusinessGroupRef | null {
  const t = text.toLowerCase()
  for (const r of rules) {
    if (r.keys.some((k) => t.includes(k.toLowerCase()))) return r.ref
  }
  return null
}

const NAME_KEYWORD_RULES: Array<{ keys: string[]; ref: BusinessGroupRef }> = [
  { keys: ['商品', 'sku', '类目', '分类', '店铺'], ref: { code: 'product_center', name: '商品中心' } },
  { keys: ['订单', '发货', '退货', '售后', '运单', '承运'], ref: { code: 'order_center', name: '订单中心' } },
  { keys: ['库存', '仓库', '入库', '出库', '采购', '进货', '调拨', 'wms'], ref: { code: 'inventory_center', name: '库存中心' } },
  { keys: ['客户', '评价', '反馈', '会员', 'crm'], ref: { code: 'customer_center', name: '客户中心' } },
  { keys: ['学生', '教师', '课程', '班级', '学籍', '教务', '成绩', '排课', '出勤', '考试'], ref: { code: 'edu_center', name: '教务中心' } },
  { keys: ['用户', '角色', '权限', '字典', '菜单', '部门', '岗位', '审计', '日志', '系统'], ref: { code: 'system_settings', name: '系统设置' } }
]

const CODE_PREFIX_RULES: Array<{ prefix: string; ref: BusinessGroupRef }> = [
  { prefix: 'product', ref: { code: 'product_center', name: '商品中心' } },
  { prefix: 'order', ref: { code: 'order_center', name: '订单中心' } },
  { prefix: 'ship', ref: { code: 'order_center', name: '订单中心' } },
  { prefix: 'return', ref: { code: 'order_center', name: '订单中心' } },
  { prefix: 'inventory', ref: { code: 'inventory_center', name: '库存中心' } },
  { prefix: 'stock', ref: { code: 'inventory_center', name: '库存中心' } },
  { prefix: 'purchase', ref: { code: 'inventory_center', name: '库存中心' } },
  { prefix: 'customer', ref: { code: 'customer_center', name: '客户中心' } },
  { prefix: 'review', ref: { code: 'customer_center', name: '客户中心' } },
  { prefix: 'student', ref: { code: 'edu_center', name: '教务中心' } },
  { prefix: 'teacher', ref: { code: 'edu_center', name: '教务中心' } },
  { prefix: 'course', ref: { code: 'edu_center', name: '教务中心' } },
  { prefix: 'class_', ref: { code: 'edu_center', name: '教务中心' } },
  { prefix: 'exam_', ref: { code: 'edu_center', name: '教务中心' } },
  { prefix: 'user', ref: { code: 'system_settings', name: '系统设置' } },
  { prefix: 'role', ref: { code: 'system_settings', name: '系统设置' } }
]

export function inferBusinessGroupForModule(mod: Pick<GeneratorModuleSchema, 'code' | 'name'>): BusinessGroupRef {
  const built = BUILT_IN_GROUP[mod.code]
  if (built) return built

  const known = KNOWN_MODULE_CODE_GROUP[mod.code]
  if (known) return known

  const byName = matchKeywords(mod.name, NAME_KEYWORD_RULES)
  if (byName) return byName

  const c = mod.code.toLowerCase()
  for (const { prefix, ref } of CODE_PREFIX_RULES) {
    if (c.startsWith(prefix)) return ref
  }

  const misc = CANONICAL_BUSINESS_GROUPS.find((g) => g.code === 'misc')!
  return { code: misc.code, name: misc.name }
}

export function resolveGroupMeta(groupCode?: string | null): BusinessGroupRef {
  const code = (groupCode ?? 'misc').trim() || 'misc'
  const canon = findCanonicalGroup(code)
  if (canon) return { code: canon.code, name: canon.name }
  return { code, name: code }
}

export function getSuggestedGroupForCatalogModule(mod: RecommendedCatalogModule): {
  suggestedGroupCode: string
  suggestedGroupName: string
} {
  const ref = inferBusinessGroupForModule({ code: mod.code, name: mod.name })
  return { suggestedGroupCode: ref.code, suggestedGroupName: ref.name }
}
