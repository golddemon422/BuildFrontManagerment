export function homeOverviewTemplateTs(): string {
  return `import type { HomeSceneKind } from '../utils/inferHomeScene'

export type HomeMetric = { key: string; title: string; value: string; suffix?: string }

export type HomeRecentRow = Record<string, string>

export type AppLocale = 'zh' | 'en'

export function homeIntroLine(scene: HomeSceneKind, locale: AppLocale = 'zh'): string {
  if (locale === 'en') {
    switch (scene) {
      case 'commerce':
        return 'Focus on store operations and fulfillment — key metrics at a glance.'
      case 'warehouse':
        return 'Track stock and movements to reduce shortage and overstock.'
      case 'crm':
        return 'Strengthen customer relationships and follow-ups.'
      case 'education':
        return 'Support academic operations with clear data.'
      default:
        return 'Your unified workspace — jump into modules for daily work.'
    }
  }
  switch (scene) {
    case 'commerce':
      return '聚焦店铺经营与订单履约，关键指标一目了然。'
    case 'warehouse':
      return '掌握库存与出入库动态，降低缺货与积压风险。'
    case 'crm':
      return '沉淀客户关系与跟进节奏，提升转化与复购。'
    case 'education':
      return '服务教学运行与师生协同，保障教务数据清晰。'
    default:
      return '统一管理工作台，快速进入各业务模块处理日常事务。'
  }
}

export function homeMetrics(scene: HomeSceneKind, locale: AppLocale = 'zh'): HomeMetric[] {
  if (locale === 'en') {
    switch (scene) {
      case 'commerce':
        return [
          { key: 'sales', title: 'Sales today', value: '$ 3,980', suffix: '+6.2% vs yday' },
          { key: 'orders', title: 'Orders', value: '186', suffix: '12 unpaid' },
          { key: 'aov', title: 'AOV', value: '$ 154', suffix: '' },
          { key: 'ship', title: 'To ship', value: '23', suffix: '' },
          { key: 'after', title: 'After-sales', value: '5', suffix: '' },
          { key: 'stock', title: 'Stock alerts', value: '8', suffix: 'SKU' }
        ]
      case 'warehouse':
        return [
          { key: 'total', title: 'In stock', value: '42,800', suffix: 'pcs' },
          { key: 'in', title: 'Inbound today', value: '1,260', suffix: '' },
          { key: 'out', title: 'Outbound today', value: '980', suffix: '' },
          { key: 'low', title: 'Low stock', value: '14', suffix: '' },
          { key: 'pending', title: 'Pending review', value: '3', suffix: '' },
          { key: 'turn', title: 'Turnover days', value: '26', suffix: 'd' }
        ]
      case 'crm':
        return [
          { key: 'c', title: 'Customers', value: '3,482', suffix: '' },
          { key: 'n', title: 'New today', value: '26', suffix: '' },
          { key: 'f', title: 'Follow-ups', value: '41', suffix: '' },
          { key: 'v', title: 'Visits this week', value: '128', suffix: '' },
          { key: 'w', title: 'Win rate', value: '34%', suffix: '' },
          { key: 'l', title: 'Contracts due', value: '6', suffix: '' }
        ]
      case 'education':
        return [
          { key: 's', title: 'Students', value: '2,860', suffix: '' },
          { key: 'cl', title: 'Classes', value: '64', suffix: '' },
          { key: 't', title: 'Teachers', value: '178', suffix: '' },
          { key: 'a', title: 'Attendance', value: '97.2%', suffix: '' },
          { key: 'c', title: 'Classes this week', value: '312', suffix: '' },
          { key: 'e', title: 'Leave requests', value: '9', suffix: '' }
        ]
      default:
        return [
          { key: 't1', title: 'Todos', value: '18', suffix: '' },
          { key: 't2', title: 'In progress', value: '7', suffix: '' },
          { key: 't3', title: 'Done', value: '42', suffix: '' },
          { key: 't4', title: 'Notifications', value: '5', suffix: '' },
          { key: 't5', title: 'Active users', value: '126', suffix: '' },
          { key: 't6', title: 'Health', value: 'Good', suffix: '' }
        ]
    }
  }
  switch (scene) {
    case 'commerce':
      return [
        { key: 'sales', title: '今日销售额', value: '¥ 28,640', suffix: '较昨日 +6.2%' },
        { key: 'orders', title: '今日订单', value: '186', suffix: '待支付 12' },
        { key: 'aov', title: '客单价', value: '¥ 154', suffix: '' },
        { key: 'ship', title: '待发货', value: '23', suffix: '单' },
        { key: 'after', title: '售后处理中', value: '5', suffix: '单' },
        { key: 'stock', title: '库存预警', value: '8', suffix: 'SKU' }
      ]
    case 'warehouse':
      return [
        { key: 'total', title: '在库总量', value: '42,800', suffix: '件' },
        { key: 'in', title: '今日入库', value: '1,260', suffix: '件' },
        { key: 'out', title: '今日出库', value: '980', suffix: '件' },
        { key: 'low', title: '低库存预警', value: '14', suffix: '条' },
        { key: 'pending', title: '待复核单据', value: '3', suffix: '单' },
        { key: 'turn', title: '周转天数', value: '26', suffix: '天' }
      ]
    case 'crm':
      return [
        { key: 'c', title: '客户总数', value: '3,482', suffix: '位' },
        { key: 'n', title: '今日新增', value: '26', suffix: '位' },
        { key: 'f', title: '待跟进', value: '41', suffix: '位' },
        { key: 'v', title: '本周回访', value: '128', suffix: '次' },
        { key: 'w', title: '赢单率', value: '34%', suffix: '' },
        { key: 'l', title: '即将到期合同', value: '6', suffix: '份' }
      ]
    case 'education':
      return [
        { key: 's', title: '在校学生', value: '2,860', suffix: '人' },
        { key: 'cl', title: '班级数量', value: '64', suffix: '个' },
        { key: 't', title: '任课教师', value: '178', suffix: '人' },
        { key: 'a', title: '今日出勤率', value: '97.2%', suffix: '' },
        { key: 'c', title: '本周课程', value: '312', suffix: '节' },
        { key: 'e', title: '待处理请假', value: '9', suffix: '条' }
      ]
    default:
      return [
        { key: 't1', title: '今日待办', value: '18', suffix: '项' },
        { key: 't2', title: '处理中', value: '7', suffix: '项' },
        { key: 't3', title: '已完成', value: '42', suffix: '项' },
        { key: 't4', title: '消息通知', value: '5', suffix: '条' },
        { key: 't5', title: '活跃用户', value: '126', suffix: '人' },
        { key: 't6', title: '系统健康度', value: '良好', suffix: '' }
      ]
  }
}

export function homeRecentTable(
  scene: HomeSceneKind,
  locale: AppLocale = 'zh'
): { columns: { title: string; dataIndex: string }[]; data: HomeRecentRow[] } {
  if (locale === 'en') {
    switch (scene) {
      case 'commerce':
        return {
          columns: [
            { title: 'Order', dataIndex: 'a' },
            { title: 'Amount', dataIndex: 'b' },
            { title: 'Status', dataIndex: 'c' },
            { title: 'Time', dataIndex: 'd' }
          ],
          data: [
            { a: 'SO882910', b: '$ 328.00', c: 'Shipping', d: '10:24' },
            { a: 'SO882905', b: '$ 1,099.00', c: 'Done', d: '09:58' },
            { a: 'SO882901', b: '$ 56.00', c: 'Unpaid', d: '09:12' }
          ]
        }
      case 'warehouse':
        return {
          columns: [
            { title: 'No.', dataIndex: 'a' },
            { title: 'Type', dataIndex: 'b' },
            { title: 'Warehouse', dataIndex: 'c' },
            { title: 'Time', dataIndex: 'd' }
          ],
          data: [
            { a: 'IN230411', b: 'Inbound', c: 'East-1', d: '11:02' },
            { a: 'OU230411', b: 'Outbound', c: 'South', d: '10:40' },
            { a: 'IN230410', b: 'Inbound', c: 'East-1', d: '16:18' }
          ]
        }
      case 'crm':
        return {
          columns: [
            { title: 'Account', dataIndex: 'a' },
            { title: 'Action', dataIndex: 'b' },
            { title: 'Owner', dataIndex: 'c' },
            { title: 'Time', dataIndex: 'd' }
          ],
          data: [
            { a: 'Acme Ltd', b: 'Call', c: 'Lee', d: '10:50' },
            { a: 'Beta Co', b: 'Proposal', c: 'Wang', d: '10:12' },
            { a: 'Gamma Med', b: 'Visit', c: 'Zhou', d: 'Yesterday' }
          ]
        }
      case 'education':
        return {
          columns: [
            { title: 'Slot', dataIndex: 'a' },
            { title: 'Course', dataIndex: 'b' },
            { title: 'Room', dataIndex: 'c' },
            { title: 'Time', dataIndex: 'd' }
          ],
          data: [
            { a: '3rd', b: 'Calculus', c: 'B203', d: '10:00' },
            { a: '4th', b: 'English', c: '108', d: '11:00' },
            { a: '5th', b: 'Data Structures', c: 'C405', d: '14:00' }
          ]
        }
      default:
        return {
          columns: [
            { title: 'Item', dataIndex: 'a' },
            { title: 'Type', dataIndex: 'b' },
            { title: 'Status', dataIndex: 'c' },
            { title: 'Time', dataIndex: 'd' }
          ],
          data: [
            { a: 'Approval PR-1024', b: 'Approval', c: 'Pending', d: '10:36' },
            { a: 'Maintenance notice', b: 'News', c: 'Read', d: 'Yesterday' },
            { a: 'Monthly report', b: 'Task', c: 'Doing', d: 'Yesterday' }
          ]
        }
    }
  }
  switch (scene) {
    case 'commerce':
      return {
        columns: [
          { title: '订单号', dataIndex: 'a' },
          { title: '金额', dataIndex: 'b' },
          { title: '状态', dataIndex: 'c' },
          { title: '时间', dataIndex: 'd' }
        ],
        data: [
          { a: 'SO882910', b: '¥ 328.00', c: '待发货', d: '10:24' },
          { a: 'SO882905', b: '¥ 1,099.00', c: '已完成', d: '09:58' },
          { a: 'SO882901', b: '¥ 56.00', c: '待支付', d: '09:12' }
        ]
      }
    case 'warehouse':
      return {
        columns: [
          { title: '单号', dataIndex: 'a' },
          { title: '类型', dataIndex: 'b' },
          { title: '仓库', dataIndex: 'c' },
          { title: '时间', dataIndex: 'd' }
        ],
        data: [
          { a: 'IN230411', b: '入库', c: '华东一号仓', d: '11:02' },
          { a: 'OU230411', b: '出库', c: '华南中心仓', d: '10:40' },
          { a: 'IN230410', b: '入库', c: '华东一号仓', d: '16:18' }
        ]
      }
    case 'crm':
      return {
        columns: [
          { title: '客户', dataIndex: 'a' },
          { title: '动作', dataIndex: 'b' },
          { title: '负责人', dataIndex: 'c' },
          { title: '时间', dataIndex: 'd' }
        ],
        data: [
          { a: '杭州星辰科技', b: '电话回访', c: '李敏', d: '10:50' },
          { a: '上海云帆贸易', b: '方案发送', c: '王磊', d: '10:12' },
          { a: '深圳蓝海医疗', b: '上门拜访', c: '周倩', d: '昨天' }
        ]
      }
    case 'education':
      return {
        columns: [
          { title: '节次', dataIndex: 'a' },
          { title: '课程', dataIndex: 'b' },
          { title: '教室', dataIndex: 'c' },
          { title: '时间', dataIndex: 'd' }
        ],
        data: [
          { a: '第3节', b: '高等数学（A）', c: '教学楼 B203', d: '10:00' },
          { a: '第4节', b: '大学英语', c: '外语楼 108', d: '11:00' },
          { a: '第5节', b: '数据结构', c: '实验楼 C405', d: '14:00' }
        ]
      }
    default:
      return {
        columns: [
          { title: '事项', dataIndex: 'a' },
          { title: '类型', dataIndex: 'b' },
          { title: '状态', dataIndex: 'c' },
          { title: '时间', dataIndex: 'd' }
        ],
        data: [
          { a: '审批：采购申请 PR-1024', b: '审批', c: '待处理', d: '10:36' },
          { a: '通知：系统维护窗口', b: '公告', c: '已读', d: '昨天' },
          { a: '任务：月度报表核对', b: '任务', c: '进行中', d: '昨天' }
        ]
      }
  }
}
`
}

/** react-js-antd：由 TS 模板剥离类型注解，保持业务数据一致 */
export function homeOverviewTemplateJs(): string {
  return homeOverviewTemplateTs()
    .replace(/import type \{ HomeSceneKind \} from '\.\.\/utils\/inferHomeScene'\r?\n/, '')
    .replace(/export type HomeMetric = \{[\s\S]*?\}\r?\n\r?\n/, '')
    .replace(/export type HomeRecentRow = Record<string, string>\r?\n\r?\n/, '')
    .replace(/export type AppLocale = 'zh' \| 'en'\r?\n\r?\n/, '')
    .replace(
      /export function homeIntroLine\(scene: HomeSceneKind, locale: AppLocale = 'zh'\): string/,
      "export function homeIntroLine(scene, locale = 'zh')"
    )
    .replace(
      /export function homeMetrics\(scene: HomeSceneKind, locale: AppLocale = 'zh'\): HomeMetric\[\]/,
      "export function homeMetrics(scene, locale = 'zh')"
    )
    .replace(
      /export function homeRecentTable\(\r?\n  scene: HomeSceneKind,\r?\n  locale: AppLocale = 'zh'\r?\n\): \{ columns: \{ title: string; dataIndex: string \}\[\]; data: HomeRecentRow\[\] \} \{/,
      "export function homeRecentTable(\n  scene,\n  locale = 'zh'\n) {"
    )
}
