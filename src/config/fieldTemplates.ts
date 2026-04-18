import type { GeneratorFieldSchema } from '../types/generatorSchema'

const f = (
  label: string,
  key: string,
  type: GeneratorFieldSchema['type'],
  table: boolean,
  form: boolean,
  search: boolean
): GeneratorFieldSchema => ({ label, key, type, table, form, search })

export const GENERIC_FALLBACK_FIELDS: GeneratorFieldSchema[] = [
  f('名称', 'name', 'string', true, true, true),
  f('编号', 'code', 'string', true, true, true),
  f('状态', 'status', 'enum', true, true, true),
  f('备注', 'remark', 'string', false, true, false),
  f('创建时间', 'createdAt', 'date', true, false, false),
  f('更新时间', 'updatedAt', 'date', true, false, false)
]

export const FIELD_TEMPLATES_BY_MODULE_CODE: Record<string, GeneratorFieldSchema[]> = {
  user: [
    f('用户名', 'username', 'string', true, true, true),
    f('邮箱', 'email', 'string', true, true, true),
    f('启用', 'enabled', 'boolean', true, true, false)
  ],
  role: [
    f('角色名称', 'name', 'string', true, true, true),
    f('角色标识', 'code', 'string', true, true, false)
  ],
  product: [
    f('标题', 'title', 'string', true, true, true),
    f('价格', 'price', 'number', true, true, false),
    f('状态', 'status', 'enum', true, true, true)
  ],
  order_list: [
    f('订单号', 'orderNo', 'string', true, true, true),
    f('金额', 'amount', 'number', true, true, false),
    f('订单状态', 'status', 'enum', true, true, true),
    f('下单时间', 'orderedAt', 'date', true, false, true)
  ],
  order: [
    f('订单号', 'orderNo', 'string', true, true, true),
    f('金额', 'amount', 'number', true, true, false),
    f('订单状态', 'status', 'enum', true, true, true)
  ],
  shipping_mgmt: [
    f('运单号', 'trackingNo', 'string', true, true, true),
    f('承运商', 'carrier', 'string', true, true, true),
    f('发货时间', 'shippedAt', 'date', true, true, false),
    f('物流状态', 'status', 'enum', true, true, true)
  ],
  return_after_sales: [
    f('售后单号', 'ticketNo', 'string', true, true, true),
    f('关联订单', 'orderNo', 'string', true, true, true),
    f('退款金额', 'refundAmount', 'number', true, true, false),
    f('处理状态', 'status', 'enum', true, true, true)
  ],
  payment_record: [
    f('流水号', 'txnNo', 'string', true, true, true),
    f('订单号', 'orderNo', 'string', true, true, true),
    f('支付金额', 'amount', 'number', true, true, false),
    f('支付时间', 'paidAt', 'date', true, false, true),
    f('交易状态', 'status', 'enum', true, true, true)
  ],
  customer_review: [
    f('订单号', 'orderNo', 'string', true, true, true),
    f('评分', 'rating', 'number', true, true, false),
    f('评价内容', 'content', 'string', true, false, false),
    f('评价时间', 'reviewedAt', 'date', true, false, false)
  ],
  exception_order: [
    f('异常单号', 'exceptionNo', 'string', true, true, true),
    f('关联订单', 'orderNo', 'string', true, true, true),
    f('异常类型', 'type', 'enum', true, true, true),
    f('状态', 'status', 'enum', true, true, true)
  ],
  product_category: [
    f('类目名称', 'name', 'string', true, true, true),
    f('父级编码', 'parentCode', 'string', true, true, false),
    f('排序', 'sort', 'number', true, true, false)
  ],
  inventory_info: [
    f('SKU', 'sku', 'string', true, true, true),
    f('仓库', 'warehouse', 'string', true, true, true),
    f('可用数量', 'qty', 'number', true, true, false)
  ],
  student_archive: [
    f('学号', 'studentNo', 'string', true, true, true),
    f('姓名', 'name', 'string', true, true, true),
    f('班级', 'className', 'string', true, true, true)
  ],
  student: [
    f('学号', 'studentNo', 'string', true, true, true),
    f('姓名', 'name', 'string', true, true, true),
    f('班级', 'className', 'string', true, true, true)
  ],
  student_status: [
    f('学籍号', 'rollNo', 'string', true, true, true),
    f('年级', 'grade', 'string', true, true, true),
    f('在读状态', 'status', 'enum', true, true, true)
  ],
  class_mgmt: [
    f('班级名称', 'className', 'string', true, true, true),
    f('年级', 'grade', 'string', true, true, true),
    f('班主任', 'headTeacher', 'string', true, true, false)
  ],
  course_catalog: [
    f('课程名', 'title', 'string', true, true, true),
    f('学分', 'credit', 'number', true, true, false),
    f('院系', 'department', 'string', true, true, true)
  ],
  exam_grade: [
    f('考试名称', 'examName', 'string', true, true, true),
    f('科目', 'subject', 'string', true, true, true),
    f('分数', 'score', 'number', true, true, false)
  ],
  teacher_mgmt: [
    f('工号', 'jobNo', 'string', true, true, true),
    f('姓名', 'name', 'string', true, true, true),
    f('职称', 'titleRank', 'string', true, true, false)
  ],
  attendance_log: [
    f('日期', 'day', 'date', true, true, true),
    f('学号', 'studentNo', 'string', true, true, true),
    f('出勤结果', 'result', 'enum', true, true, true)
  ]
}

export type NameFieldRule = {
  id: string
  nameIncludes: string[]
  fields: GeneratorFieldSchema[]
}

export const NAME_FIELD_RULES_ORDERED: NameFieldRule[] = [
  { id: 'exception', nameIncludes: ['异常订单'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.exception_order! },
  { id: 'order-list', nameIncludes: ['订单列表'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.order_list! },
  { id: 'order-mgmt', nameIncludes: ['订单管理'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.order_list! },
  { id: 'shipping', nameIncludes: ['发货管理', '发货'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.shipping_mgmt! },
  { id: 'return', nameIncludes: ['退货售后', '退货'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.return_after_sales! },
  { id: 'payment', nameIncludes: ['支付流水'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.payment_record! },
  {
    id: 'review',
    nameIncludes: ['客户评价', '商品评价', '服务评价', '评价管理'],
    fields: FIELD_TEMPLATES_BY_MODULE_CODE.customer_review!
  },
  {
    id: 'user',
    nameIncludes: ['用户管理', '账号管理', '会员管理', '用户'],
    fields: FIELD_TEMPLATES_BY_MODULE_CODE.user!
  },
  { id: 'role', nameIncludes: ['角色管理', '角色'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.role! },
  { id: 'category', nameIncludes: ['商品分类', '类目'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.product_category! },
  { id: 'product', nameIncludes: ['商品信息', '商品管理'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.product! },
  { id: 'inventory', nameIncludes: ['库存信息', '库存管理', '库存'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.inventory_info! },
  { id: 'student-archive', nameIncludes: ['学生档案'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.student_archive! },
  { id: 'student-status', nameIncludes: ['学籍信息', '学籍'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.student_status! },
  { id: 'class', nameIncludes: ['班级管理', '班级'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.class_mgmt! },
  { id: 'course', nameIncludes: ['课程列表', '课程'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.course_catalog! },
  { id: 'exam', nameIncludes: ['考试成绩', '考试'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.exam_grade! },
  { id: 'teacher', nameIncludes: ['教师管理', '教师'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.teacher_mgmt! },
  { id: 'attendance', nameIncludes: ['出勤记录', '出勤'], fields: FIELD_TEMPLATES_BY_MODULE_CODE.attendance_log! }
]

/** 常见自定义 code → 与 FIELD_TEMPLATES_BY_MODULE_CODE 对齐的模板键 */
export const MODULE_CODE_TEMPLATE_ALIASES: Record<string, string> = {
  'order-list': 'order_list',
  orderlist: 'order_list',
  dingdan: 'order',
  ding_dan: 'order',
  shipment: 'shipping_mgmt',
  fahuo: 'shipping_mgmt',
  logistics: 'shipping_mgmt',
  tuihuo: 'return_after_sales',
  shouhou: 'return_after_sales',
  refund: 'return_after_sales',
  pay: 'payment_record',
  zhifu: 'payment_record',
  pingjia: 'customer_review',
  review: 'customer_review',
  yichang: 'exception_order',
  abnormal_order: 'exception_order',
  category: 'product_category',
  cate: 'product_category',
  stock: 'inventory_info',
  kucun: 'inventory_info',
  xuesheng: 'student_archive',
  archive: 'student_archive',
  xueji: 'student_status',
  banji: 'class_mgmt',
  kecheng: 'course_catalog',
  chengji: 'exam_grade',
  laoshi: 'teacher_mgmt',
  kaoqin: 'attendance_log'
}

/**
 * 按「项目名称」轻量补充 1～2 个常用字段（不覆盖模块主模板，仅追加未出现的 key）
 */
export const PROJECT_SCENARIO_SUPPLEMENT_RULES: Array<{
  id: string
  keywords: string[]
  fields: GeneratorFieldSchema[]
}> = [
  {
    id: 'edu',
    keywords: ['学校', '学院', '教育', '教务', '校园'],
    fields: [f('校区', 'campus', 'string', true, true, false), f('学年', 'schoolYear', 'string', true, true, true)]
  },
  {
    id: 'commerce',
    keywords: ['商城', '电商', '零售', '门店', '卖场'],
    fields: [f('门店/渠道', 'channel', 'string', true, true, true)]
  },
  {
    id: 'logistics',
    keywords: ['物流', '仓储', '供应链'],
    fields: [f('仓库编码', 'warehouseCode', 'string', true, true, true)]
  },
  {
    id: 'finance',
    keywords: ['财务', '结算', '对账', '发票'],
    fields: [f('币种', 'currency', 'enum', true, true, false)]
  }
]

export type NameFieldMatchRow = {
  id: string
  fragment: string
  fields: GeneratorFieldSchema[]
}

/** 名称匹配：按片段长度降序，优先命中更具体的词（如「客户评价」先于「评价」） */
export const NAME_FIELD_MATCH_RULES_FLAT: NameFieldMatchRow[] = (() => {
  const rows: NameFieldMatchRow[] = []
  for (const rule of NAME_FIELD_RULES_ORDERED) {
    for (const fragment of rule.nameIncludes) {
      rows.push({ id: rule.id, fragment, fields: rule.fields })
    }
  }
  rows.sort((a, b) => b.fragment.length - a.fragment.length)
  return rows
})()
