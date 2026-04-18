export function inferHomeSceneTs(): string {
  return `import type { GenModuleSchema, GenSchema } from '../types/generated-schema'
import { getFlatModulesFromSchema } from './schemaModules'

export type HomeSceneKind = 'commerce' | 'warehouse' | 'crm' | 'education' | 'generic'

function norm(s: string) {
  return s.trim().toLowerCase()
}

/** 根据项目名称、分组 code、模块 code/名称推断首页业务场景 */
export function inferHomeScene(data: GenSchema): HomeSceneKind {
  const label = norm(data.projectName ?? '')
  const hay: string[] = [label]

  for (const g of data.groups ?? []) {
    hay.push(norm(g.name), norm(g.code))
    for (const m of g.modules ?? []) {
      hay.push(norm(m.name), norm(m.code))
    }
  }
  const blob = hay.join(' ')

  const eduKeys = ['教育', '学校', '学生', '教师', '课程', '班级', '学籍', '教务', '成绩', 'edu', 'student', 'teacher', 'course', 'class_']
  if (eduKeys.some((k) => blob.includes(k))) return 'education'

  const whKeys = ['仓储', 'wms', '入库', '出库', '库存', '仓库', '调拨', 'inbound', 'outbound', 'inventory', 'warehouse']
  if (whKeys.some((k) => blob.includes(k))) return 'warehouse'

  const crmKeys = ['客户', '会员', 'crm', '跟进', '回访', '线索', 'customer', 'review']
  if (crmKeys.some((k) => blob.includes(k))) return 'crm'

  const shopKeys = ['商品', '订单', '店铺', 'sku', '发货', '售后', '电商', '销售', 'product', 'order', 'shop', 'mall']
  if (shopKeys.some((k) => blob.includes(k))) return 'commerce'

  const mods = getFlatModulesFromSchema(data)
  const score = (pred: (m: GenModuleSchema) => boolean) => mods.filter(pred).length

  if (score((m) => /student|teacher|course|class|grade|attendance/i.test(m.code))) return 'education'
  if (score((m) => /inbound|outbound|inventory|stock|warehouse|wms/i.test(m.code))) return 'warehouse'
  if (score((m) => /customer|crm|member|follow|visit/i.test(m.code))) return 'crm'
  if (score((m) => /product|order|sku|shop|ship|return|sales/i.test(m.code))) return 'commerce'

  return 'generic'
}
`
}
