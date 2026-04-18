import { MODULE_NAME_SUMMARY_EN } from '../../i18n/moduleCatalogEn'
import type { GeneratorLocale, GeneratorModuleSchema } from '../../types/generatorSchema'

/**
 * 常见中文模块标题 → 英文（README 英文版兜底；优先仍用 module code 目录与 schema 内已有英文名）。
 * 键为常见后台用词，用于未命中 MODULE_NAME_SUMMARY_EN 且界面仍为中文名的模块。
 */
export const COMMON_CN_MODULE_TITLE_TO_EN: Record<string, string> = {
  商品管理: 'Product Management',
  商品分类: 'Product Categories',
  商品类目: 'Product Categories',
  SKU管理: 'SKU Management',
  SKU: 'SKU Management',
  订单列表: 'Order List',
  订单管理: 'Order Management',
  订单明细: 'Order Details',
  库存信息: 'Inventory',
  库存管理: 'Inventory Management',
  仓储管理: 'Warehouse Management',
  客户评价: 'Customer Reviews',
  评价管理: 'Reviews',
  用户管理: 'User Management',
  角色管理: 'Role Management',
  权限管理: 'Permission Management',
  部门管理: 'Department Management',
  员工管理: 'Employee Management',
  客户管理: 'Customer Management',
  客户列表: 'Customer List',
  财务管理: 'Financial Management',
  报表中心: 'Reports Center',
  数据报表: 'Reports',
  系统配置: 'System Configuration',
  参数配置: 'Parameters',
  字典管理: 'Dictionary Management',
  操作日志: 'Audit Log',
  审计日志: 'Audit Log',
  文件管理: 'File Management',
  消息通知: 'Notifications',
  公告管理: 'Announcements',
  审批管理: 'Approvals',
  待办事项: 'Todos',
  内容管理: 'Content Management',
  文章管理: 'Articles',
  分类管理: 'Category Management',
  标签管理: 'Tags',
  优惠券: 'Coupons',
  营销管理: 'Marketing',
  促销活动: 'Promotions',
  会员管理: 'Membership',
  积分管理: 'Points',
  支付管理: 'Payments',
  退款管理: 'Refunds',
  物流管理: 'Logistics',
  供应商管理: 'Supplier Management',
  采购管理: 'Procurement',
  合同管理: 'Contracts',
  项目管理: 'Projects',
  任务管理: 'Tasks',
  日程管理: 'Calendar',
  设备管理: 'Equipment',
  资产管理: 'Assets',
  工单管理: 'Tickets',
  客服工单: 'Support Tickets',
  数据统计: 'Statistics',
  仪表盘: 'Dashboard',
  首页: 'Home',
  仪表盘概览: 'Dashboard Overview'
}

function hasCjk(s: string): boolean {
  return /[\u4e00-\u9fff]/.test(s)
}

function codeToTitle(code: string): string {
  return code
    .split(/[_\-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

/**
 * README 中展示的模块名：中文模板用中文名；英文模板优先目录 code、其次兜底映射，避免出现中文。
 */
export function displayModuleNameForReadme(m: GeneratorModuleSchema, locale: GeneratorLocale): string {
  if (locale !== 'zh') {
    const byCatalog = MODULE_NAME_SUMMARY_EN[m.code]?.name
    if (byCatalog) return byCatalog
    const trimmed = m.name.trim()
    if (!hasCjk(trimmed)) return trimmed
    const mapped = COMMON_CN_MODULE_TITLE_TO_EN[trimmed]
    if (mapped) return mapped
    return codeToTitle(m.code || 'module')
  }
  return m.name
}
