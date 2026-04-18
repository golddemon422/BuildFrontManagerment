import { MODULE_NAME_SUMMARY_EN } from '../i18n/moduleCatalogEn'
import type { FrontendStackCode, GeneratorFieldType, GeneratorLocale, GeneratorModuleSchema } from '../types/generatorSchema'

/** 技术栈选项顺序；标题与说明文案见 `getFrontendStackCardCopy`（随控制台语言切换） */
export const FRONTEND_STACKS: readonly FrontendStackCode[] = [
  'react-ts-antd',
  'react-js-antd',
  'vue3-ts-element-plus',
  'vue3-js-element-plus'
]

export const FIELD_TYPES: Array<{
  value: GeneratorFieldType
  /** 下拉主文案：避免让用户猜 string/number 等术语 */
  label: string
  /** Tooltip / 副说明 */
  hint: string
}> = [
  {
    value: 'string',
    label: '短文本',
    hint: '适合名称、编号、说明等常用一行文字（系统内部记为 string，无需理解）。'
  },
  {
    value: 'number',
    label: '数字（整数或小数）',
    hint: '适合数量、金额、评分等可比较大小的数字；整数与小数都选此项即可。'
  },
  {
    value: 'boolean',
    label: '是否',
    hint: '只有两个状态，例如启用/停用、是/否。'
  },
  {
    value: 'enum',
    label: '固定选项',
    hint: '从预先定好的几项里选择，例如状态：待处理/进行中/已完成。'
  },
  {
    value: 'date',
    label: '日期或时间',
    hint: '记录某个时间点（如创建时间）；若需要「日期+时刻」也可先用此项。'
  }
]

export const BUILT_IN_MODULES: Array<{
  name: string
  code: string
  /** 生成器控制台展示用短描述，不参与种子数据结构 */
  summary: string
  seedFields: GeneratorModuleSchema['fields']
}> = [
  {
    name: '用户管理',
    code: 'user',
    summary: '账号、资料与启用状态，适合作为登录与权限体系的基础模块。',
    seedFields: [
      { label: '用户名', key: 'username', type: 'string', table: true, form: true, search: true },
      { label: '邮箱', key: 'email', type: 'string', table: true, form: true, search: true },
      { label: '启用', key: 'enabled', type: 'boolean', table: true, form: true, search: false }
    ]
  },
  {
    name: '角色管理',
    code: 'role',
    summary: '角色与标识管理，用于拼装「谁可以做什么」的授权骨架。',
    seedFields: [
      { label: '角色名称', key: 'name', type: 'string', table: true, form: true, search: true },
      { label: '角色标识', key: 'code', type: 'string', table: true, form: true, search: false },
      { label: '创建时间', key: 'createdAt', type: 'date', table: false, form: false, search: false }
    ]
  },
  {
    name: '商品管理',
    code: 'product',
    summary: '商品主数据与售卖状态，适合电商或内容型后台的能力起点。',
    seedFields: [
      { label: '标题', key: 'title', type: 'string', table: true, form: true, search: true },
      { label: '价格', key: 'price', type: 'number', table: true, form: true, search: false },
      { label: '状态', key: 'status', type: 'enum', table: true, form: true, search: true }
    ]
  }
]

/** 模块页：通用基础能力（用户 / 角色） */
export const CORE_BASE_MODULE_CODES = ['user', 'role'] as const

export const CORE_BASE_MODULES = BUILT_IN_MODULES.filter((m) =>
  (CORE_BASE_MODULE_CODES as readonly string[]).includes(m.code)
)

/** 模块页「拼装内置能力」（用户/角色）在英文下的展示名 */
export function getLocalizedCoreModules(locale: GeneratorLocale) {
  if (locale !== 'en') return CORE_BASE_MODULES
  return CORE_BASE_MODULES.map((m) => {
    const en = MODULE_NAME_SUMMARY_EN[m.code]
    return en ? { ...m, name: en.name, summary: en.summary } : m
  })
}

