import type { GeneratorFieldSchema } from '../types/generatorSchema'

/** 列表 / 表单 / 搜索：仅作数据键；页面向用户展示 label + description */
export const FIELD_VISIBILITY_META: Array<{
  fieldKey: keyof Pick<GeneratorFieldSchema, 'table' | 'form' | 'search'>
  label: string
  description: string
}> = [
  {
    fieldKey: 'table',
    label: '列表展示',
    description: '是否在数据列表（表格）中显示这一列，方便一眼浏览记录。'
  },
  {
    fieldKey: 'form',
    label: '表单录入',
    description: '新增或编辑一条记录时，是否需要填写或修改这个字段。'
  },
  {
    fieldKey: 'search',
    label: '支持搜索',
    description: '是否允许按这个字段去查找、筛选数据（类似按姓名、编号检索）。'
  }
]

/** 推荐卡片上简短展示（与上方开关文案一致） */
export const FIELD_VISIBILITY_SHORT_LABELS: Record<'table' | 'form' | 'search', string> = {
  table: '列表展示',
  form: '表单录入',
  search: '支持搜索'
}
