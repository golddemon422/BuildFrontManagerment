/** 生成物：Ant Design 图标名 → @element-plus/icons-vue 组件名 */
export function vueAntToEpIconTs(): string {
  return `/** 与菜单解析输出的 Ant Design 图标名对齐，映射到 Element Plus 图标组件 */
export const ANT_TO_EP: Record<string, string> = {
  AppstoreOutlined: 'Grid',
  HomeOutlined: 'House',
  UserOutlined: 'User',
  TeamOutlined: 'UserFilled',
  SafetyOutlined: 'Lock',
  IdcardOutlined: 'Postcard',
  ShoppingOutlined: 'Goods',
  BarcodeOutlined: 'PriceTag',
  ProfileOutlined: 'List',
  ShoppingCartOutlined: 'ShoppingCart',
  ContactsOutlined: 'Avatar',
  SolutionOutlined: 'Guide',
  InboxOutlined: 'Box',
  DatabaseOutlined: 'Coin',
  ShopOutlined: 'Shop',
  CarOutlined: 'Van',
  RocketOutlined: 'Promotion',
  ApartmentOutlined: 'OfficeBuilding',
  ClusterOutlined: 'Connection',
  UserSwitchOutlined: 'Switch',
  CalendarOutlined: 'Calendar',
  PayCircleOutlined: 'Wallet',
  NotificationOutlined: 'BellFilled',
  MailOutlined: 'Message',
  BellOutlined: 'Bell',
  PieChartOutlined: 'PieChart',
  DashboardOutlined: 'Odometer',
  FileSearchOutlined: 'Search',
  SecurityScanOutlined: 'View',
  SettingOutlined: 'Setting',
  ControlOutlined: 'Operation',
  ToolOutlined: 'Tools',
  BookOutlined: 'Notebook',
  FolderOutlined: 'FolderOpened',
  GoldOutlined: 'TrophyBase',
  AccountBookOutlined: 'Wallet',
  TransactionOutlined: 'CreditCard',
  ReadOutlined: 'Reading',
  CoffeeOutlined: 'CoffeeCup',
  EditOutlined: 'EditPen',
  CustomerServiceOutlined: 'Service',
  StarOutlined: 'Star',
  TagsOutlined: 'CollectionTag',
  TrademarkOutlined: 'Medal',
  StoreOutlined: 'Shop',
  FileTextOutlined: 'Document',
  LayoutOutlined: 'Monitor',
  ContainerOutlined: 'Box',
  FundOutlined: 'Histogram',
  ScheduleOutlined: 'Calendar',
  FlagOutlined: 'Flag'
}

export const DEFAULT_EP_ICON = 'Grid'
export const HOME_EP_ICON = 'House'

export function toEpIcon(antName: string): string {
  return ANT_TO_EP[antName] ?? DEFAULT_EP_ICON
}
`
}

export function vueAntToEpIconJs(): string {
  return vueAntToEpIconTs()
    .replace(/: Record<string, string>/, '')
    .replace(/antName: string/g, 'antName')
    .replace(/: string/g, '')
}
