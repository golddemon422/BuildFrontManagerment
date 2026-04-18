/** 菜单图标：模块 code 优先 → 精确标签 → 关键词 → 去重 */

export function menuIconsConfigTs(): string {
  return `export type KeywordIconRule = {
  keywords: string[]
  icon: string
}

export const DEFAULT_MENU_ICON = 'AppstoreOutlined'

export const HOME_ICON = 'HomeOutlined'

/** 常见模块 code → 图标（避免仅靠中文名猜测） */
export const EXACT_ICON_BY_CODE: Record<string, string> = {
  home: 'HomeOutlined',
  user: 'UserOutlined',
  users: 'TeamOutlined',
  role: 'SafetyOutlined',
  account: 'IdcardOutlined',
  product: 'ShoppingOutlined',
  sku: 'BarcodeOutlined',
  order: 'ProfileOutlined',
  orders: 'ShoppingCartOutlined',
  customer: 'ContactsOutlined',
  crm: 'SolutionOutlined',
  inventory: 'InboxOutlined',
  stock: 'DatabaseOutlined',
  warehouse: 'ShopOutlined',
  ship: 'CarOutlined',
  logistics: 'RocketOutlined',
  dept: 'ApartmentOutlined',
  department: 'ApartmentOutlined',
  org: 'ClusterOutlined',
  employee: 'UserSwitchOutlined',
  attendance: 'CalendarOutlined',
  salary: 'PayCircleOutlined',
  announcement: 'NotificationOutlined',
  message: 'MailOutlined',
  notification: 'BellOutlined',
  report: 'PieChartOutlined',
  dashboard: 'DashboardOutlined',
  log: 'FileSearchOutlined',
  audit: 'SecurityScanOutlined',
  setting: 'SettingOutlined',
  settings: 'ControlOutlined',
  config: 'ToolOutlined',
  dict: 'BookOutlined',
  file: 'FolderOutlined',
  asset: 'GoldOutlined',
  finance: 'AccountBookOutlined',
  pay: 'TransactionOutlined',
  course: 'ReadOutlined',
  class: 'TeamOutlined',
  student: 'SolutionOutlined',
  teacher: 'CoffeeOutlined',
  exam: 'EditOutlined',
  ticket: 'CustomerServiceOutlined',
  review: 'StarOutlined',
  category: 'TagsOutlined',
  brand: 'TrademarkOutlined',
  shop: 'StoreOutlined',
  article: 'FileTextOutlined',
  cms: 'LayoutOutlined'
}

/** 精确匹配（标签 trim 后全小写） */
export const EXACT_ICON_BY_LABEL: Record<string, string> = {
  '商品': 'ShoppingOutlined',
  '分类': 'TagsOutlined',
  'sku': 'BarcodeOutlined',
  '订单': 'ProfileOutlined',
  '仓库': 'DatabaseOutlined',
  '客户': 'UserOutlined'
}

/** 关键词命中顺序：靠前优先 */
export const KEYWORD_ICON_RULES: KeywordIconRule[] = [
  { keywords: ['商品', 'product', 'goods'], icon: 'ShoppingOutlined' },
  { keywords: ['分类', '类目', 'category', '标签'], icon: 'TagsOutlined' },
  { keywords: ['sku', '规格', '条码', 'barcode'], icon: 'BarcodeOutlined' },
  { keywords: ['订单', 'order', '单据'], icon: 'ProfileOutlined' },
  { keywords: ['仓库', '仓储', '库存', 'warehouse', 'wms'], icon: 'DatabaseOutlined' },
  { keywords: ['客户', '会员', 'crm', 'customer'], icon: 'UserOutlined' },
  { keywords: ['首页', 'home'], icon: 'HomeOutlined' },
  { keywords: ['发货', '物流'], icon: 'CarOutlined' },
  { keywords: ['退货', '售后'], icon: 'CustomerServiceOutlined' },
  { keywords: ['系统', '设置', '权限'], icon: 'SettingOutlined' },
  { keywords: ['教务', '课程', '班级'], icon: 'BookOutlined' }
]

/** 主图标冲突时的备选（尽量不重复语义） */
export const FALLBACK_ICON_POOL = [
  'ShopOutlined',
  'FileTextOutlined',
  'FolderOutlined',
  'ScheduleOutlined',
  'BellOutlined',
  'FlagOutlined',
  'PieChartOutlined',
  'TeamOutlined',
  'ContainerOutlined',
  'FundOutlined'
]

function norm(s: string) {
  return s.trim().toLowerCase()
}

export function resolvePreferredIconName(label: string): string {
  const labelKey = norm(label)
  if (!labelKey) return DEFAULT_MENU_ICON
  const exact = EXACT_ICON_BY_LABEL[labelKey]
  if (exact) return exact
  for (const r of KEYWORD_ICON_RULES) {
    for (const k of r.keywords) {
      if (labelKey.includes(norm(k))) return r.icon
    }
  }
  return DEFAULT_MENU_ICON
}

/** 按模块 / 分组 code 优先解析图标 */
export function resolveIconFromCode(code: string, label: string): string {
  const c = norm(code).replace(/-/g, '_')
  if (!c || c === 'home' || c === '__home__') return HOME_ICON
  if (c.startsWith('g:') || c.startsWith('grp:')) {
    const gc = c.replace(/^g:/, '').replace(/^grp:/, '')
    const byG = EXACT_ICON_BY_CODE[gc]
    if (byG) return byG
    return resolvePreferredIconName(label)
  }
  const direct = EXACT_ICON_BY_CODE[c]
  if (direct) return direct
  const parts = c.split('_')
  for (const p of parts) {
    if (EXACT_ICON_BY_CODE[p]) return EXACT_ICON_BY_CODE[p]
  }
  return resolvePreferredIconName(label)
}

export type IconEntry = { code: string; label: string }

/** 与侧栏顺序一致的去重图标列表（home 请调用方单独用 HOME_ICON） */
export function assignUniqueIconNamesFromCodes(entries: IconEntry[]): string[] {
  const used = new Set<string>()
  return entries.map(({ code, label }) => {
    let name = resolveIconFromCode(code, label)
    if (!used.has(name)) {
      used.add(name)
      return name
    }
    for (const alt of FALLBACK_ICON_POOL) {
      if (!used.has(alt)) {
        used.add(alt)
        return alt
      }
    }
    used.add(DEFAULT_MENU_ICON)
    return DEFAULT_MENU_ICON
  })
}

/** @deprecated 仅兼容旧模板；请用 assignUniqueIconNamesFromCodes */
export function assignUniqueIconNames(labels: string[]): string[] {
  return assignUniqueIconNamesFromCodes(labels.map((label) => ({ code: '', label })))
}
`
}

/** react-js-antd */
export function menuIconsConfigJs(): string {
  return menuIconsConfigTs()
    .replace(/export type KeywordIconRule = \{[\s\S]*?\}\r?\n\r?\n/, '')
    .replace(
      /export const EXACT_ICON_BY_LABEL: Record<string, string> =/,
      'export const EXACT_ICON_BY_LABEL ='
    )
    .replace(
      /export const EXACT_ICON_BY_CODE: Record<string, string> =/,
      'export const EXACT_ICON_BY_CODE ='
    )
    .replace(/export const KEYWORD_ICON_RULES: KeywordIconRule\[\] =/, 'export const KEYWORD_ICON_RULES =')
    .replace(/export type IconEntry = \{[\s\S]*?\}\r?\n\r?\n/, '')
    .replace(/export function resolvePreferredIconName\(label: string\): string/, 'export function resolvePreferredIconName(label)')
    .replace(/export function resolveIconFromCode\(code: string, label: string\): string/, 'export function resolveIconFromCode(code, label)')
    .replace(
      /export function assignUniqueIconNamesFromCodes\(entries: IconEntry\[\]\): string\[\]/,
      'export function assignUniqueIconNamesFromCodes(entries)'
    )
    .replace(
      /export function assignUniqueIconNames\(labels: string\[\]\): string\[\]/,
      'export function assignUniqueIconNames(labels)'
    )
    .replace(/function norm\(s: string\)/, 'function norm(s)')
    .replace(
      /return entries.map\(\(\{ code, label \}\) =>/,
      'return entries.map(({ code, label }) =>'
    )
    .replace(/new Set<string>\(\)/g, 'new Set()')
}

export function getMenuIconTsx(): string {
  return `import * as Icons from '@ant-design/icons'
import type { ComponentType } from 'react'
import { DEFAULT_MENU_ICON } from '../config/menuIcons'

export function DynamicMenuIcon(props: { name: string }) {
  const pool = Icons as Record<string, ComponentType<{ className?: string }>>
  const Icon = pool[props.name] ?? pool[DEFAULT_MENU_ICON]
  return <Icon />
}
`
}

/** react-js-antd：DynamicMenuIcon，无 TS */
export function getMenuIconJsxJs(): string {
  return getMenuIconTsx()
    .replace(/import type \{ ComponentType \} from 'react'\r?\n/, '')
    .replace(
      /export function DynamicMenuIcon\(props: \{ name: string \}\)/,
      'export function DynamicMenuIcon(props)'
    )
    .replace(
      /const pool = Icons as Record<string, ComponentType<\{ className\?: string \}>>/,
      'const pool = Icons'
    )
}

export function sidebarMenuCss(): string {
  return `/* 侧栏：一级 / 二级视觉区分 + 主题 token */
.admin-sider {
  border-inline-end: 1px solid var(--ant-color-border-secondary) !important;
  box-shadow: 2px 0 12px rgba(15, 23, 42, 0.06);
}

.admin-root--business_clean .admin-sider {
  background: linear-gradient(180deg, var(--ant-color-bg-container) 0%, var(--ant-color-bg-layout) 100%) !important;
}

.admin-root--ecommerce_ops .admin-sider {
  background: linear-gradient(180deg, var(--ant-color-bg-elevated) 0%, var(--ant-color-bg-layout) 100%) !important;
}

.admin-root--dark_pro .admin-sider {
  box-shadow: 2px 0 16px rgba(0, 0, 0, 0.45);
}

.admin-root--dark_pro .admin-sider-brand-sub {
  color: var(--ant-color-text-secondary);
}

.admin-sider-brand {
  min-height: 64px;
  display: flex;
  align-items: center;
  padding: 0 20px 0 22px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: 0.04em;
  line-height: 1.35;
  border-bottom: 1px solid var(--ant-color-border-secondary);
}

.admin-sider-brand-sub {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0;
  color: var(--ant-color-text-secondary);
}

/* 一级分组：更大、更粗 */
.admin-sider-menu .ant-menu-submenu-title {
  padding-inline: 18px !important;
  margin-inline: 10px !important;
  margin-block: 6px !important;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 700;
  line-height: 52px !important;
  height: auto !important;
  min-height: 52px;
  color: var(--ant-color-text);
}

/* 二级模块 */
.admin-sider-menu .ant-menu-item-only-child {
  padding-inline: 32px !important;
  margin-inline: 10px !important;
  margin-block: 4px !important;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  line-height: 48px !important;
  height: auto !important;
  min-height: 48px;
  color: var(--ant-color-text-secondary);
}

.admin-sider-menu .ant-menu-submenu .ant-menu-item-only-child {
  margin-inline-start: 8px !important;
}

.admin-sider-menu .ant-menu-item .anticon,
.admin-sider-menu .ant-menu-submenu-title .anticon {
  font-size: 20px;
  margin-inline-end: 12px !important;
}

.admin-sider-menu.ant-menu-dark .ant-menu-item .anticon,
.admin-sider-menu.ant-menu-dark .ant-menu-submenu-title .anticon {
  color: var(--ant-color-text-light-solid);
}

.admin-sider-menu.ant-menu-inline .ant-menu-sub.ant-menu-inline {
  background: transparent !important;
}

.admin-sider-menu.ant-menu-light .ant-menu-item-selected,
.admin-sider-menu.ant-menu-light .ant-menu-submenu-selected > .ant-menu-submenu-title {
  background: color-mix(in srgb, var(--ant-color-primary) 14%, transparent) !important;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ant-color-primary) 12%, transparent);
}

.admin-root--ecommerce_ops .admin-sider-menu.ant-menu-light .ant-menu-item-selected,
.admin-root--ecommerce_ops .admin-sider-menu.ant-menu-light .ant-menu-submenu-selected > .ant-menu-submenu-title {
  background: color-mix(in srgb, var(--ant-color-primary) 14%, transparent) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ant-color-primary) 15%, transparent);
}

.admin-sider-menu.ant-menu-light .ant-menu-item-selected {
  font-weight: 700;
}

.admin-sider-menu.ant-menu-light .ant-menu-item:hover,
.admin-sider-menu.ant-menu-light .ant-menu-submenu-title:hover {
  background: var(--ant-control-item-bg-hover) !important;
}

.admin-sider-menu.ant-menu-dark .ant-menu-submenu-title,
.admin-sider-menu.ant-menu-dark .ant-menu-item {
  border-radius: 10px;
}

.admin-sider-menu.ant-menu-dark .ant-menu-item-selected {
  font-weight: 700;
  background: color-mix(in srgb, var(--ant-color-primary) 28%, transparent) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ant-color-primary) 35%, transparent);
}

.admin-sider-menu.ant-menu-dark .ant-menu-item:hover,
.admin-sider-menu.ant-menu-dark .ant-menu-submenu-title:hover {
  background: var(--ant-control-item-bg-hover) !important;
}
`
}
