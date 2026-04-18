/** 生成物：zh/en 文案 + 轻量 t()，无额外 npm 依赖 */

export function localesZhJson(): string {
  return JSON.stringify(
    {
      'layout.home': '首页',
      'layout.workbench': '工作台',
      'layout.adminSubtitle': '后台管理',
      'layout.brandFallback': '管理后台',
      'home.welcome': '欢迎使用「{{name}}」',
      'home.section.stats': '业务概览',
      'home.section.shortcuts': '快捷入口',
      'home.section.recent': '最近动态',
      'home.shortcut.hint': '进入业务模块',
      'home.moreModules': '更多模块请使用左侧导航进入。',
      'home.refresh': '刷新',
      'crud.search.title': '筛选条件',
      'crud.search.query': '查询',
      'crud.search.reset': '重置',
      'crud.table.title': '数据列表',
      'crud.table.empty.hint': '点击新增开始创建',
      'crud.table.empty.add': '新增',
      'crud.table.ops': '操作',
      'crud.table.edit': '编辑',
      'crud.table.delete': '删除',
      'crud.table.deleteConfirm': '确认删除该行？',
      'crud.table.colHint': '当前暂无可展示的列表列，可先使用「新增」录入数据，或稍后在维护界面补充列表字段。',
      'crud.empty.colTitle': '说明',
      'crud.page.subtitle': '在此维护「{{name}}」相关数据，支持筛选查询、列表浏览与新增编辑。',
      'crud.action.add': '新增',
      'crud.drawer.add': '新增',
      'crud.drawer.edit': '编辑',
      'crud.drawer.cancel': '取消',
      'crud.drawer.ok': '确定',
      'crud.enum.opt1': '选项一',
      'crud.enum.opt2': '选项二',
      'crud.enum.opt3': '选项三',
      'crud.placeholder.select': '请选择',
      'crud.placeholder.input': '请输入',
      'crud.placeholder.keyword': '关键词',
      'crud.toast.saved': '已保存',
      'crud.rule.required': '请填写{{label}}',
      'pagination.total': '共 {{total}} 条',
      'common.cancel': '取消',
      'crud.popconfirm.ok': '删除'
    },
    null,
    2
  )
}

export function localesEnJson(): string {
  return JSON.stringify(
    {
      'layout.home': 'Home',
      'layout.workbench': 'Workbench',
      'layout.adminSubtitle': 'Admin',
      'layout.brandFallback': 'Admin',
      'home.welcome': 'Welcome to {{name}}',
      'home.section.stats': 'Overview',
      'home.section.shortcuts': 'Shortcuts',
      'home.section.recent': 'Recent activity',
      'home.shortcut.hint': 'Open module',
      'home.moreModules': 'More modules are available in the sidebar.',
      'home.refresh': 'Refresh',
      'crud.search.title': 'Filters',
      'crud.search.query': 'Search',
      'crud.search.reset': 'Reset',
      'crud.table.title': 'Data',
      'crud.table.empty.hint': 'Create your first record',
      'crud.table.empty.add': 'Add',
      'crud.table.ops': 'Actions',
      'crud.table.edit': 'Edit',
      'crud.table.delete': 'Delete',
      'crud.table.deleteConfirm': 'Delete this row?',
      'crud.table.colHint': 'No list columns configured yet. Use Add or configure fields later.',
      'crud.empty.colTitle': 'Note',
      'crud.page.subtitle': 'Manage data for {{name}}: filter, browse, add and edit.',
      'crud.action.add': 'Add',
      'crud.drawer.add': 'Add',
      'crud.drawer.edit': 'Edit',
      'crud.drawer.cancel': 'Cancel',
      'crud.drawer.ok': 'OK',
      'crud.enum.opt1': 'Option A',
      'crud.enum.opt2': 'Option B',
      'crud.enum.opt3': 'Option C',
      'crud.placeholder.select': 'Select',
      'crud.placeholder.input': 'Enter',
      'crud.placeholder.keyword': 'Keyword',
      'crud.toast.saved': 'Saved',
      'crud.rule.required': '{{label}} is required',
      'pagination.total': '{{total}} items',
      'common.cancel': 'Cancel',
      'crud.popconfirm.ok': 'Delete'
    },
    null,
    2
  )
}

export function i18nRuntimeTs(): string {
  return `import zh from '../locales/zh.json'
import en from '../locales/en.json'
import schema from '../generated/schema.json'
import type { GenSchema } from '../types/generated-schema'

type Dict = Record<string, string>

const DATA = schema as GenSchema

const dicts: Record<'zh' | 'en', Dict> = {
  zh: zh as Dict,
  en: en as Dict
}

export function getAppLocale(): 'zh' | 'en' {
  return DATA.locale === 'en' ? 'en' : 'zh'
}

/** 轻量文案：优先当前语言，回退中文 */
export function t(key: string, vars?: Record<string, string | number>): string {
  const lng = getAppLocale()
  let s = dicts[lng][key] ?? dicts.zh[key] ?? key
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = s.split('{{' + k + '}}').join(String(v))
    }
  }
  return s
}
`
}

/** 生成物（react-js-antd）：与 strings.ts 逻辑一致，无 TS 语法 */
export function i18nRuntimeJs(): string {
  return `import zh from '../locales/zh.json'
import en from '../locales/en.json'
import schema from '../generated/schema.json'

const DATA = schema

const dicts = {
  zh,
  en
}

export function getAppLocale() {
  return DATA.locale === 'en' ? 'en' : 'zh'
}

export function t(key, vars) {
  const lng = getAppLocale()
  let s = dicts[lng][key] ?? dicts.zh[key] ?? key
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = s.split('{{' + k + '}}').join(String(v))
    }
  }
  return s
}
`
}
