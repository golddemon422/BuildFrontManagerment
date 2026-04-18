import type { GeneratorLocale } from '../types/generatorSchema'

/** 内置/专属模板：模块+键 与 种子中文 → 英文（仅当当前 label 仍为种子中文时替换） */
const SPECIFIC_TRIPLES: Array<{ m: string; k: string; zh: string; en: string }> = [
  { m: 'user', k: 'username', zh: '用户名', en: 'Username' },
  { m: 'user', k: 'email', zh: '邮箱', en: 'Email' },
  { m: 'user', k: 'enabled', zh: '启用', en: 'Enabled' },
  { m: 'role', k: 'name', zh: '角色名称', en: 'Role name' },
  { m: 'role', k: 'code', zh: '角色标识', en: 'Role code' },
  { m: 'role', k: 'createdAt', zh: '创建时间', en: 'Created at' },
  { m: 'product', k: 'title', zh: '标题', en: 'Title' },
  { m: 'product', k: 'price', zh: '价格', en: 'Price' },
  { m: 'product', k: 'status', zh: '状态', en: 'Status' }
]

/**
 * 同一中文 label 在不同 field key 下英文不同（与 `managementScenariosCatalog` 种子一致）。
 */
const KEY_LABEL_TRIPLES: Array<{ k: string; zh: string; en: string }> = [
  { k: 'tier', zh: '等级', en: 'Tier' },
  { k: 'severity', zh: '等级', en: 'Severity' },
  { k: 'material', zh: '物料', en: 'Material' },
  { k: 'sku', zh: '物料', en: 'SKU' },
  { k: 'account', zh: '客户', en: 'Account' },
  { k: 'customer', zh: '客户', en: 'Customer' },
  { k: 'name', zh: '客户', en: 'Customer' },
  { k: 'title', zh: '岗位', en: 'Job title' },
  { k: 'position', zh: '岗位', en: 'Position' },
  { k: 'payMethod', zh: '方式', en: 'Payment method' },
  { k: 'channel', zh: '方式', en: 'Channel' }
]

/**
 * 场景目录 `fi('中文', key)` 中出现的固定中文 label → 英文（全量覆盖各业务线）。
 * 不含仅由 KEY_LABEL_TRIPLES 处理的「客户 / 等级 / 物料 / 岗位 / 方式」。
 */
const SEED_ZH_TO_EN: Record<string, string> = {
  CI: 'CI',
  SKU: 'SKU',
  BOM: 'BOM',
  单号: 'No.',
  学号: 'Student ID',
  姓名: 'Full name',
  班级: 'Class',
  学籍号: 'School roll no.',
  年级: 'Grade',
  证件号: 'ID no.',
  备注: 'Remark',
  班级名称: 'Class name',
  班主任: 'Homeroom teacher',
  人数: 'Class size',
  课程名: 'Course title',
  学分: 'Credits',
  院系: 'Faculty / Department',
  工号: 'Employee ID',
  职称: 'Academic title',
  考试名: 'Exam name',
  科目: 'Subject',
  分数: 'Score',
  星期: 'Weekday',
  节次: 'Period',
  教室: 'Classroom',
  日期: 'Date',
  类目名: 'Category name',
  父级: 'Parent',
  排序: 'Sort order',
  规格: 'Specification',
  售价: 'Price',
  订单号: 'Order no.',
  金额: 'Amount',
  运单号: 'Tracking no.',
  承运商: 'Carrier',
  售后单号: 'After-sales no.',
  原因: 'Reason',
  店铺名: 'Shop name',
  负责人: 'Owner',
  仓库: 'Warehouse',
  可用量: 'Available quantity',
  采购单号: 'PO no.',
  供应商: 'Supplier',
  评分: 'Rating',
  内容: 'Content',
  批次: 'Batch',
  数量: 'Quantity',
  联系人: 'Contact',
  调拨单号: 'Transfer no.',
  调出仓: 'From warehouse',
  调入仓: 'To warehouse',
  节点: 'Node',
  时间: 'Time',
  签收人: 'Signer',
  患者号: 'Patient no.',
  手机: 'Phone',
  挂号单号: 'Registration no.',
  科室: 'Department',
  病历号: 'Medical record no.',
  主诉: 'Chief complaint',
  诊断: 'Diagnosis',
  处方号: 'Prescription no.',
  医生: 'Doctor',
  报告号: 'Report no.',
  项目: 'Item',
  号源: 'Slot quota',
  流水号: 'Serial no.',
  药品名: 'Drug name',
  部门: 'Department',
  部门名: 'Department name',
  上级: 'Parent',
  职级: 'Job level',
  编制: 'Headcount',
  期间: 'Period',
  实发: 'Net pay',
  类型: 'Type',
  周期: 'Cycle',
  得分: 'Score',
  发票号: 'Invoice no.',
  对账单号: 'Statement no.',
  结算单号: 'Settlement no.',
  付款单号: 'Payment no.',
  收款方: 'Payee',
  回款单号: 'Collection no.',
  报表: 'Report',
  房号: 'Room no.',
  面积: 'Area',
  账单号: 'Bill no.',
  工单号: 'Work order no.',
  车位号: 'Parking space no.',
  车牌: 'License plate',
  访客: 'Visitor',
  被访: 'Host',
  标题: 'Title',
  发布人: 'Publisher',
  菜品: 'Menu item',
  价格: 'Price',
  门店: 'Store',
  店长: 'Store manager',
  会员号: 'Member no.',
  积分: 'Points',
  营业额: 'Revenue',
  客户名: 'Customer name',
  商机名: 'Opportunity name',
  阶段: 'Stage',
  合同号: 'Contract no.',
  来源: 'Source',
  线索: 'Lead title',
  模板: 'Template',
  版本: 'Version',
  主题: 'Topic',
  会议室: 'Meeting room',
  任务: 'Task',
  截止: 'Due date',
  资产: 'Asset',
  作者: 'Author',
  产品: 'Product',
  路线: 'Routing',
  检验员: 'Inspector',
  设备: 'Equipment',
  需求号: 'Requirement no.',
  事项: 'Item',
  票号: 'Ticket no.',
  窗口: 'Window',
  证照号: 'License no.',
  到期: 'Expiration',
  事件号: 'Event no.',
  网格: 'Grid',
  文号: 'Document ref.',
  变更号: 'Change no.',
  环境: 'Environment',
  操作人: 'Operator',
  动作: 'Action',
  文件名: 'File name',
  大小: 'Size',
  字典: 'Dictionary',
  项: 'Entry',
  键: 'Key',
  值: 'Value',
  名称: 'Name',
  资产号: 'Asset no.',
  渠道: 'Channel',
  评级: 'Grade',
  结果: 'Result',
  状态: 'Status'
}

/** 通用兜底：字段 key 与固定中文 label 一一对应时替换（与种子常见写法一致） */
const GENERIC_ZH_EN: Record<string, { zh: string; en: string }> = {
  name: { zh: '名称', en: 'Name' },
  code: { zh: '编号', en: 'Code' },
  status: { zh: '状态', en: 'Status' },
  remark: { zh: '备注', en: 'Remark' },
  createdAt: { zh: '创建时间', en: 'Created at' },
  updatedAt: { zh: '更新时间', en: 'Updated at' }
}

function resolveEnglishFieldLabel(moduleCode: string, key: string, storedLabel: string): string | undefined {
  const t = storedLabel.trim()
  const spec = SPECIFIC_TRIPLES.find((r) => r.m === moduleCode && r.k === key && r.zh === t)
  if (spec) return spec.en
  const byKey = KEY_LABEL_TRIPLES.find((r) => r.k === key && r.zh === t)
  if (byKey) return byKey.en
  const seed = SEED_ZH_TO_EN[t]
  if (seed) return seed
  const gen = GENERIC_ZH_EN[key]
  if (gen && gen.zh === t) return gen.en
  return undefined
}

/**
 * 字段行展示用 label：英文界面下将未改动的种子中文换成英文；用户已编辑的 label 原样显示。
 */
export function displayFieldLabel(
  moduleCode: string,
  key: string,
  storedLabel: string,
  locale: GeneratorLocale | undefined
): string {
  if (locale !== 'en') return storedLabel
  return resolveEnglishFieldLabel(moduleCode, key, storedLabel) ?? storedLabel
}

/** 若能从种子推断英文，则写入 schema.label_en */
export function computeEnglishFieldLabel(moduleCode: string, key: string, storedLabel: string): string | undefined {
  return resolveEnglishFieldLabel(moduleCode, key, storedLabel)
}
