import type { GeneratorFieldSchema } from '../types/generatorSchema'
import type { ManagementScenarioRule, ScenarioKeyword } from '../types/moduleRecommendation'

const fi = (
  label: string,
  key: string,
  type: GeneratorFieldSchema['type'] = 'string',
  search = true
): GeneratorFieldSchema => ({
  label,
  key,
  type,
  table: true,
  form: true,
  search: type === 'boolean' ? false : search
})

const M = (
  name: string,
  code: string,
  summary: string,
  fields: GeneratorFieldSchema[],
  usesBuiltInSeed?: boolean
) => ({ name, code, summary, fields, usesBuiltInSeed })

const K = (term: string, weight?: number, aliases?: string[]): ScenarioKeyword => ({ term, weight, aliases })

export const RECOMMENDATION_RULES_VERSION = '2026-04-local'

/** 管理系统场景规则库：关键词加权 + 模块种子（纯前端） */
export const MANAGEMENT_SCENARIO_RULES: ManagementScenarioRule[] = [
  {
    id: 'education',
    category: 'education',
    categoryLabel: '教育类',
    description: '学校、教务、培训机构与学籍教学场景。',
    basePriority: 0.2,
    keywords: [
      K('学生', 1.45, ['学员']),
      K('教务', 1.5),
      K('学籍', 1.4),
      K('学号', 1.3),
      K('学校', 1.2),
      K('选课', 1.25),
      K('培训', 1.15, ['教培']),
      K('教师', 1.2, ['老师', '师资']),
      K('课程', 1.2),
      K('成绩', 1.15, ['考试', '考试成绩']),
      K('排课', 1.35),
      K('出勤', 1.1, ['考勤']),
      K('班级', 1.25),
      K('校园', 0.9),
      K('student', 1.05)
    ],
    modules: [
      M('学生档案', 'student_archive', '基本信息与联系方式。', [
        fi('学号', 'studentNo'),
        fi('姓名', 'name'),
        fi('班级', 'className')
      ]),
      M('学籍信息', 'student_status', '年级、专业与在读状态。', [
        fi('学籍号', 'rollNo'),
        fi('年级', 'grade'),
        fi('状态', 'status', 'enum')
      ]),
      M('学号信息', 'student_number_info', '学号规则与唯一性。', [
        fi('学号', 'studentNo'),
        fi('证件号', 'idNo'),
        fi('备注', 'remark', 'string', false)
      ]),
      M('班级管理', 'class_mgmt', '班级编制与教室。', [
        fi('班级名称', 'className'),
        fi('班主任', 'headTeacher'),
        fi('人数', 'size', 'number', false)
      ]),
      M('课程列表', 'course_catalog', '课程名、学分与开课院系。', [
        fi('课程名', 'title'),
        fi('学分', 'credit', 'number', false),
        fi('院系', 'department')
      ]),
      M('教师管理', 'teacher_mgmt', '工号、职称与任课。', [
        fi('工号', 'jobNo'),
        fi('姓名', 'name'),
        fi('职称', 'titleRank')
      ]),
      M('考试成绩', 'exam_grade', '科目与分数。', [
        fi('考试名', 'examName'),
        fi('科目', 'subject'),
        fi('分数', 'score', 'number', false)
      ]),
      M('排课管理', 'timetable_mgmt', '节次与教室冲突占位。', [
        fi('星期', 'weekday'),
        fi('节次', 'slot'),
        fi('教室', 'room')
      ]),
      M('出勤记录', 'attendance_log', '课堂或宿舍考勤。', [
        fi('日期', 'day', 'date', false),
        fi('学号', 'studentNo'),
        fi('结果', 'result', 'enum')
      ])
    ]
  },
  {
    id: 'ecommerce',
    category: 'ecommerce',
    categoryLabel: '电商 / 商品 / 店铺类',
    description: '商品、订单、店铺与交易履约。',
    basePriority: 0.25,
    keywords: [
      K('电商', 1.4),
      K('商品', 1.45),
      K('订单', 1.5),
      K('店铺', 1.35, ['门店', '网店']),
      K('sku', 1.2),
      K('发货', 1.25),
      K('退货', 1.2, ['售后']),
      K('库存', 1.15),
      K('进货', 1.1, ['采购进货']),
      K('评价', 1.0, ['客户评价']),
      K('商城', 1.25),
      K('order', 1.15)
    ],
    modules: [
      M('商品信息', 'product', '与内置商品种子对齐。', [], true),
      M('商品分类', 'product_category', '类目树与排序。', [
        fi('类目名', 'name'),
        fi('父级', 'parentCode'),
        fi('排序', 'sort', 'number', false)
      ]),
      M('SKU 管理', 'sku_mgmt', '规格、条码与售价。', [
        fi('SKU', 'sku'),
        fi('规格', 'spec'),
        fi('售价', 'price', 'number', false)
      ]),
      M('订单列表', 'order_list', '订单流水与状态。', [
        fi('订单号', 'orderNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('发货管理', 'shipping_mgmt', '运单与承运商。', [
        fi('运单号', 'trackingNo'),
        fi('承运商', 'carrier'),
        fi('状态', 'status', 'enum')
      ]),
      M('退货售后', 'return_after_sales', '退款与工单。', [
        fi('售后单号', 'ticketNo'),
        fi('原因', 'reason'),
        fi('状态', 'status', 'enum')
      ]),
      M('店铺管理', 'shop_mgmt', '店铺资质与经营类目。', [
        fi('店铺名', 'shopName'),
        fi('负责人', 'owner'),
        fi('状态', 'status', 'enum')
      ]),
      M('库存信息', 'inventory_info', '仓库可用量。', [
        fi('SKU', 'sku'),
        fi('仓库', 'warehouse'),
        fi('可用量', 'qty', 'number', false)
      ]),
      M('进货列表', 'purchase_list', '采购单与到货。', [
        fi('采购单号', 'poNo'),
        fi('供应商', 'supplier'),
        fi('状态', 'status', 'enum')
      ]),
      M('客户评价', 'customer_review', '评分与晒图占位。', [
        fi('订单号', 'orderNo'),
        fi('评分', 'rating', 'number', false),
        fi('内容', 'content', 'string', false)
      ])
    ]
  },
  {
    id: 'warehouse_logistics',
    category: 'warehouse_logistics',
    categoryLabel: '仓储 / 物流 / 供应链类',
    description: '入库出库、采购调拨与物流协同。',
    basePriority: 0.2,
    keywords: [
      K('仓储', 1.45, ['仓库']),
      K('物流', 1.35),
      K('供应链', 1.4),
      K('入库', 1.3),
      K('出库', 1.3),
      K('调拨', 1.25),
      K('配送', 1.15),
      K('运单', 1.2),
      K('供应商', 1.1),
      K('采购', 1.05),
      K('wms', 1.2),
      K('tms', 1.15)
    ],
    modules: [
      M('入库记录', 'inbound', '到货验收。', [
        fi('单号', 'inboundNo'),
        fi('仓库', 'warehouse'),
        fi('状态', 'status', 'enum')
      ]),
      M('出库记录', 'outbound', '拣货复核。', [
        fi('单号', 'outboundNo'),
        fi('仓库', 'warehouse'),
        fi('状态', 'status', 'enum')
      ]),
      M('库存台账', 'inventory_ledger', '批次总账。', [
        fi('物料', 'material'),
        fi('批次', 'batch'),
        fi('数量', 'qty', 'number', false)
      ]),
      M('供应商管理', 'supplier_mgmt', '评级与联系人。', [
        fi('供应商', 'name'),
        fi('评级', 'grade'),
        fi('联系人', 'contact')
      ]),
      M('采购单', 'purchase_order', '请购与到货。', [
        fi('采购单号', 'poNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('调拨记录', 'transfer', '仓间调拨。', [
        fi('调拨单号', 'tfNo'),
        fi('调出仓', 'fromWh'),
        fi('调入仓', 'toWh')
      ]),
      M('物流单号', 'logistics_tracking', '路由节点。', [
        fi('运单号', 'trackingNo'),
        fi('节点', 'node'),
        fi('时间', 'time', 'date', false)
      ]),
      M('配送状态', 'delivery_status', '末端时效。', [
        fi('运单号', 'trackingNo'),
        fi('状态', 'status', 'enum'),
        fi('签收人', 'signer')
      ])
    ]
  },
  {
    id: 'healthcare',
    category: 'healthcare',
    categoryLabel: '医疗类',
    description: '医院、门诊、处方与收费。',
    basePriority: 0.2,
    keywords: [
      K('医院', 1.45),
      K('门诊', 1.35),
      K('诊所', 1.25),
      K('患者', 1.4),
      K('挂号', 1.3),
      K('处方', 1.35),
      K('his', 1.3),
      K('病历', 1.15),
      K('药品', 1.2),
      K('收费', 1.1),
      K('检查', 1.05, ['检验', '报告'])
    ],
    modules: [
      M('患者档案', 'patient_archive', '标识与过敏史占位。', [
        fi('患者号', 'patientNo'),
        fi('姓名', 'name'),
        fi('手机', 'phone')
      ]),
      M('挂号信息', 'registration', '号源与科室。', [
        fi('挂号单号', 'regNo'),
        fi('科室', 'dept'),
        fi('状态', 'status', 'enum')
      ]),
      M('门诊记录', 'outpatient_record', '主诉与诊断摘要。', [
        fi('病历号', 'recordNo'),
        fi('主诉', 'chief'),
        fi('诊断', 'diagnosis')
      ]),
      M('处方管理', 'prescription', '药品与用法。', [
        fi('处方号', 'rxNo'),
        fi('医生', 'doctor'),
        fi('状态', 'status', 'enum')
      ]),
      M('检查报告', 'lab_report', '检验检查。', [
        fi('报告号', 'reportNo'),
        fi('项目', 'item'),
        fi('结果', 'result', 'string', false)
      ]),
      M('医生排班', 'doctor_schedule', '号源池。', [
        fi('医生', 'doctor'),
        fi('日期', 'day', 'date', false),
        fi('号源', 'quota', 'number', false)
      ]),
      M('收费记录', 'billing', '费用明细。', [
        fi('流水号', 'billNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('药品管理', 'drug_mgmt', '药典与批次。', [
        fi('药品名', 'name'),
        fi('规格', 'spec'),
        fi('批次', 'batch')
      ])
    ]
  },
  {
    id: 'hr',
    category: 'hr',
    categoryLabel: '人事 / 企业内部管理类',
    description: '员工、组织、考勤与薪酬。',
    basePriority: 0.15,
    keywords: [
      K('人事', 1.45),
      K('hr', 1.4),
      K('员工', 1.35),
      K('考勤', 1.3),
      K('薪资', 1.35, ['薪酬', '工资']),
      K('请假', 1.2),
      K('绩效', 1.25),
      K('入职', 1.15, ['离职']),
      K('招聘', 1.1),
      K('部门', 1.05),
      K('岗位', 1.1)
    ],
    modules: [
      M('员工档案', 'employee_archive', '花名册。', [
        fi('工号', 'jobNo'),
        fi('姓名', 'name'),
        fi('部门', 'dept')
      ]),
      M('部门管理', 'dept_tree', '组织树。', [
        fi('部门名', 'name'),
        fi('上级', 'parentCode'),
        fi('负责人', 'leader')
      ]),
      M('岗位管理', 'position_mgmt', '职级编制。', [
        fi('岗位', 'title'),
        fi('职级', 'level'),
        fi('编制', 'hc', 'number', false)
      ]),
      M('考勤记录', 'attendance_hr', '打卡异常。', [
        fi('日期', 'day', 'date', false),
        fi('工号', 'jobNo'),
        fi('结果', 'result', 'enum')
      ]),
      M('薪资管理', 'payroll', '算薪与发放。', [
        fi('期间', 'period'),
        fi('工号', 'jobNo'),
        fi('实发', 'net', 'number', false)
      ]),
      M('请假审批', 'leave_approval', '年假事假。', [
        fi('单号', 'leaveNo'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('入职离职', 'onboarding', '手续清单。', [
        fi('工号', 'jobNo'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('绩效考核', 'performance', '指标与评分。', [
        fi('周期', 'cycle'),
        fi('工号', 'jobNo'),
        fi('得分', 'score', 'number', false)
      ])
    ]
  },
  {
    id: 'finance',
    category: 'finance',
    categoryLabel: '财务 / 业务结算类',
    description: '收支、发票、对账与结算。',
    basePriority: 0.15,
    keywords: [
      K('财务', 1.45),
      K('对账', 1.4),
      K('结算', 1.35),
      K('发票', 1.3),
      K('付款', 1.25),
      K('回款', 1.25),
      K('报表', 1.05),
      K('会计', 1.1),
      K('预算', 1.05),
      K('费用', 1.0)
    ],
    modules: [
      M('收入记录', 'income', '收入科目。', [
        fi('单号', 'incomeNo'),
        fi('金额', 'amount', 'number', false),
        fi('日期', 'day', 'date', false)
      ]),
      M('支出记录', 'expense', '费用类型。', [
        fi('单号', 'expNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('发票管理', 'invoice', '进项销项。', [
        fi('发票号', 'invoiceNo'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('对账单', 'reconciliation', '差异项。', [
        fi('对账单号', 'stmtNo'),
        fi('期间', 'period'),
        fi('状态', 'status', 'enum')
      ]),
      M('结算记录', 'settlement', '平台结算。', [
        fi('结算单号', 'settleNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('付款记录', 'payment_out', '付款申请。', [
        fi('付款单号', 'payNo'),
        fi('收款方', 'payee'),
        fi('状态', 'status', 'enum')
      ]),
      M('回款记录', 'payment_in', '客户回款。', [
        fi('回款单号', 'rcNo'),
        fi('客户', 'customer'),
        fi('金额', 'amount', 'number', false)
      ]),
      M('财务报表', 'finance_report', '报表任务。', [
        fi('报表', 'name'),
        fi('期间', 'period'),
        fi('状态', 'status', 'enum')
      ])
    ]
  },
  {
    id: 'property',
    category: 'property',
    categoryLabel: '物业 / 社区 / 园区类',
    description: '住户、房屋、缴费与工单。',
    basePriority: 0.12,
    keywords: [
      K('物业', 1.45),
      K('社区', 1.25),
      K('园区', 1.2),
      K('住户', 1.35, ['业主']),
      K('房屋', 1.2),
      K('缴费', 1.25),
      K('报修', 1.3),
      K('停车', 1.15),
      K('访客', 1.15),
      K('公告', 1.0)
    ],
    modules: [
      M('住户档案', 'resident_archive', '业主租户。', [
        fi('房号', 'roomNo'),
        fi('姓名', 'name'),
        fi('类型', 'type', 'enum')
      ]),
      M('房屋信息', 'house_info', '面积产权。', [
        fi('房号', 'roomNo'),
        fi('面积', 'area', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('缴费记录', 'property_bill', '物业费。', [
        fi('账单号', 'billNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('报修工单', 'repair_ticket', '上门满意度。', [
        fi('工单号', 'ticketNo'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('停车管理', 'parking', '车位月卡。', [
        fi('车位号', 'slotNo'),
        fi('车牌', 'plate'),
        fi('状态', 'status', 'enum')
      ]),
      M('访客登记', 'visitor_log', '访客与被访人。', [
        fi('访客', 'visitor'),
        fi('被访', 'host'),
        fi('时间', 'time', 'date', false)
      ]),
      M('公告通知', 'community_notice', '置顶通知。', [
        fi('标题', 'title'),
        fi('发布人', 'publisher'),
        fi('状态', 'status', 'enum')
      ])
    ]
  },
  {
    id: 'fb_retail',
    category: 'fb_retail',
    categoryLabel: '餐饮 / 零售类',
    description: '门店、菜品、收银与会员。',
    basePriority: 0.12,
    keywords: [
      K('餐饮', 1.45),
      K('餐厅', 1.2),
      K('门店', 1.25),
      K('菜品', 1.35),
      K('收银', 1.3),
      K('会员', 1.15),
      K('营业', 1.1),
      K('pos', 1.15),
      K('后厨', 1.05),
      K('外卖', 1.1)
    ],
    modules: [
      M('菜品管理', 'dish_mgmt', '价目上下架。', [
        fi('菜品', 'name'),
        fi('价格', 'price', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('门店信息', 'store_info', '地址与营业时间。', [
        fi('门店', 'name'),
        fi('店长', 'manager'),
        fi('状态', 'status', 'enum')
      ]),
      M('收银记录', 'pos_order', '班次与支付。', [
        fi('流水号', 'txnNo'),
        fi('金额', 'amount', 'number', false),
        fi('方式', 'payMethod')
      ]),
      M('库存消耗', 'fb_inventory', '原料安全库存。', [
        fi('物料', 'sku'),
        fi('数量', 'qty', 'number', false),
        fi('仓库', 'wh')
      ]),
      M('采购记录', 'fb_purchase', '供应商送货。', [
        fi('单号', 'poNo'),
        fi('供应商', 'supplier'),
        fi('状态', 'status', 'enum')
      ]),
      M('会员管理', 'member_mgmt', '等级积分。', [
        fi('会员号', 'memberNo'),
        fi('等级', 'tier'),
        fi('积分', 'points', 'number', false)
      ]),
      M('营业报表', 'fb_report', '日结毛利。', [
        fi('日期', 'day', 'date', false),
        fi('门店', 'store'),
        fi('营业额', 'revenue', 'number', false)
      ])
    ]
  },
  {
    id: 'crm',
    category: 'crm',
    categoryLabel: 'CRM / 客户管理类',
    description: '客户、线索、商机与合同。',
    basePriority: 0.18,
    keywords: [
      K('crm', 1.5),
      K('客户', 1.35),
      K('销售', 1.2),
      K('线索', 1.35),
      K('商机', 1.3),
      K('合同', 1.25),
      K('跟进', 1.2),
      K('回访', 1.1),
      K('公海', 1.05)
    ],
    modules: [
      M('客户档案', 'crm_account', '分级与负责人。', [
        fi('客户名', 'name'),
        fi('等级', 'tier'),
        fi('负责人', 'owner')
      ]),
      M('跟进记录', 'crm_followup', '拜访纪要。', [
        fi('客户', 'account'),
        fi('方式', 'channel'),
        fi('时间', 'time', 'date', false)
      ]),
      M('销售机会', 'crm_opportunity', '阶段与金额。', [
        fi('商机名', 'name'),
        fi('阶段', 'stage'),
        fi('金额', 'amount', 'number', false)
      ]),
      M('合同管理', 'crm_contract', '签订与回款计划。', [
        fi('合同号', 'contractNo'),
        fi('金额', 'amount', 'number', false),
        fi('状态', 'status', 'enum')
      ]),
      M('回访记录', 'crm_callback', '满意度。', [
        fi('客户', 'account'),
        fi('结果', 'result', 'enum'),
        fi('时间', 'time', 'date', false)
      ]),
      M('线索管理', 'crm_lead', '来源转化。', [
        fi('线索', 'title'),
        fi('来源', 'source'),
        fi('状态', 'status', 'enum')
      ])
    ]
  },
  {
    id: 'oa',
    category: 'oa',
    categoryLabel: 'OA / 协同办公类',
    description: '公告、审批、会议与任务。',
    basePriority: 0.12,
    keywords: [
      K('oa', 1.45),
      K('办公', 1.2),
      K('审批', 1.35),
      K('公告', 1.2),
      K('会议', 1.15),
      K('任务', 1.15),
      K('用章', 1.1),
      K('资产', 1.05, ['领用', '申领']),
      K('日报', 1.05, ['周报']),
      K('协同', 1.0)
    ],
    modules: [
      M('通知公告', 'oa_notice', '阅读回执。', [
        fi('标题', 'title'),
        fi('发布人', 'publisher'),
        fi('状态', 'status', 'enum')
      ]),
      M('审批流程', 'oa_approval', '模板节点。', [
        fi('模板', 'name'),
        fi('版本', 'ver'),
        fi('状态', 'status', 'enum')
      ]),
      M('会议管理', 'oa_meeting', '会议室预定。', [
        fi('主题', 'topic'),
        fi('时间', 'time', 'date', false),
        fi('会议室', 'room')
      ]),
      M('任务管理', 'oa_task', '负责人与截止。', [
        fi('任务', 'title'),
        fi('负责人', 'owner'),
        fi('截止', 'due', 'date', false)
      ]),
      M('用章申请', 'seal_request', '用印份数。', [
        fi('单号', 'no'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('资产申领', 'asset_request', '领用归还。', [
        fi('单号', 'no'),
        fi('资产', 'asset'),
        fi('状态', 'status', 'enum')
      ]),
      M('日报周报', 'work_report', '提交点评。', [
        fi('作者', 'author'),
        fi('周期', 'period'),
        fi('状态', 'status', 'enum')
      ])
    ]
  },
  {
    id: 'manufacturing',
    category: 'manufacturing',
    categoryLabel: '生产制造类',
    description: 'BOM、工艺、质检与设备。',
    basePriority: 0.08,
    keywords: [
      K('生产', 1.25),
      K('制造', 1.2),
      K('mes', 1.35),
      K('工艺', 1.15),
      K('bom', 1.25),
      K('质检', 1.2),
      K('工单', 1.15),
      K('设备', 1.1),
      K('车间', 1.05),
      K('排产', 1.1)
    ],
    modules: [
      M('生产工单', 'work_order', '工序报工。', [
        fi('工单号', 'woNo'),
        fi('产品', 'product'),
        fi('状态', 'status', 'enum')
      ]),
      M('BOM 管理', 'bom', '物料清单版本。', [
        fi('BOM', 'code'),
        fi('版本', 'ver'),
        fi('状态', 'status', 'enum')
      ]),
      M('工艺路线', 'routing', '标准工时。', [
        fi('路线', 'name'),
        fi('版本', 'ver'),
        fi('状态', 'status', 'enum')
      ]),
      M('质检记录', 'qc_record', '抽检缺陷。', [
        fi('批次', 'batch'),
        fi('结果', 'result', 'enum'),
        fi('检验员', 'inspector')
      ]),
      M('设备维保', 'equipment_maint', '保养计划。', [
        fi('设备', 'asset'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('物料需求', 'mrp', '净需求。', [
        fi('需求号', 'mrpNo'),
        fi('物料', 'sku'),
        fi('数量', 'qty', 'number', false)
      ])
    ]
  },
  {
    id: 'government',
    category: 'government',
    categoryLabel: '政务 / 公共服务类',
    description: '办事窗口与证照信访。',
    basePriority: 0.06,
    keywords: [
      K('政务', 1.35),
      K('办事', 1.15),
      K('信访', 1.2),
      K('12345', 1.25),
      K('网格', 1.1),
      K('证照', 1.1),
      K('窗口', 1.05),
      K('公共服务', 1.0)
    ],
    modules: [
      M('办事指南', 'gov_guide', '材料清单。', [
        fi('事项', 'matter'),
        fi('部门', 'dept'),
        fi('状态', 'status', 'enum')
      ]),
      M('预约取号', 'gov_queue', '大厅排队。', [
        fi('票号', 'ticketNo'),
        fi('窗口', 'window'),
        fi('状态', 'status', 'enum')
      ]),
      M('证照管理', 'license_mgmt', '到期提醒。', [
        fi('证照号', 'no'),
        fi('类型', 'type'),
        fi('到期', 'expire', 'date', false)
      ]),
      M('信访工单', 'petition', '交办回访。', [
        fi('工单号', 'no'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('网格事件', 'grid_event', '网格员上报。', [
        fi('事件号', 'no'),
        fi('网格', 'grid'),
        fi('状态', 'status', 'enum')
      ]),
      M('政策发布', 'policy_publish', '解读附件。', [
        fi('标题', 'title'),
        fi('文号', 'docNo'),
        fi('状态', 'status', 'enum')
      ])
    ]
  },
  {
    id: 'it_service',
    category: 'it_service',
    categoryLabel: 'IT 服务 / 运维类',
    description: '工单、变更与 CMDB。',
    basePriority: 0.05,
    keywords: [
      K('itsm', 1.35),
      K('工单', 1.15),
      K('运维', 1.2),
      K('变更', 1.15),
      K('cmdb', 1.25),
      K('发布', 1.05),
      K('故障', 1.1),
      K('监控', 1.05)
    ],
    modules: [
      M('服务工单', 'ticket', 'SLA 优先级。', [
        fi('工单号', 'no'),
        fi('标题', 'title'),
        fi('状态', 'status', 'enum')
      ]),
      M('变更管理', 'change_mgmt', '回滚计划。', [
        fi('变更号', 'chgNo'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('配置项', 'cmdb_ci', 'CI 属性。', [
        fi('CI', 'name'),
        fi('类型', 'type'),
        fi('状态', 'status', 'enum')
      ]),
      M('发布记录', 'release_record', '版本环境。', [
        fi('版本', 'ver'),
        fi('环境', 'env'),
        fi('状态', 'status', 'enum')
      ]),
      M('故障事件', 'incident', '根因复盘。', [
        fi('事件号', 'no'),
        fi('等级', 'severity'),
        fi('状态', 'status', 'enum')
      ]),
      M('知识库', 'kb_article', '检索点赞。', [
        fi('标题', 'title'),
        fi('作者', 'author'),
        fi('状态', 'status', 'enum')
      ])
    ]
  }
]

export const GENERIC_FALLBACK_RULE: ManagementScenarioRule = {
  id: 'generic',
  category: 'generic',
  categoryLabel: '通用管理',
  description: '跨行业常见后台能力候选。',
  keywords: [],
  modules: [
    M('部门管理', 'dept_generic', '组织编制。', [
      fi('部门名', 'name'),
      fi('上级', 'parentCode'),
      fi('负责人', 'leader')
    ]),
    M('员工档案', 'employee_generic', '花名册摘要。', [
      fi('工号', 'jobNo'),
      fi('姓名', 'name'),
      fi('岗位', 'position')
    ]),
    M('审批单', 'approval_generic', '通用审批。', [
      fi('单号', 'no'),
      fi('标题', 'title'),
      fi('状态', 'status', 'enum')
    ]),
    M('公告通知', 'announcement', '全员消息。', [
      fi('标题', 'title'),
      fi('发布人', 'publisher'),
      fi('状态', 'status', 'enum')
    ]),
    M('客户档案', 'customer_generic', '客户主数据。', [
      fi('客户', 'name'),
      fi('等级', 'tier'),
      fi('负责人', 'owner')
    ]),
    M('资产台账', 'asset_ledger_generic', '资产编号。', [
      fi('资产号', 'assetNo'),
      fi('名称', 'name'),
      fi('状态', 'status', 'enum')
    ]),
    M('报表中心', 'report_hub', '报表任务。', [
      fi('报表', 'name'),
      fi('周期', 'period'),
      fi('状态', 'status', 'enum')
    ]),
    M('消息通知', 'notification', '站内信。', [
      fi('标题', 'title'),
      fi('渠道', 'channel'),
      fi('状态', 'status', 'enum')
    ]),
    M('配置中心', 'config_center', '字典参数。', [
      fi('键', 'key'),
      fi('值', 'value'),
      fi('环境', 'env')
    ]),
    M('操作日志', 'audit_log', '关键留痕。', [
      fi('操作人', 'operator'),
      fi('动作', 'action'),
      fi('时间', 'time', 'date', false)
    ]),
    M('文件管理', 'file_cabinet', '附件权限。', [
      fi('文件名', 'name'),
      fi('大小', 'size', 'number', false),
      fi('状态', 'status', 'enum')
    ]),
    M('字典管理', 'dict_mgmt', '枚举维护。', [
      fi('字典', 'code'),
      fi('项', 'item'),
      fi('状态', 'status', 'enum')
    ])
  ]
}
