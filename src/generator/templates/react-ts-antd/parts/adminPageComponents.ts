/** 统一后台 CRUD 页面模板组件（生成物） */

export function pageContainerTsx(): string {
  return `import type { ReactNode } from 'react'

type Props = { children: ReactNode }

/** 主内容区全宽容器：与侧栏配合铺满，不再缩窄在中间 */
export function PageContainer(props: Props) {
  return <div className="admin-page-container">{props.children}</div>
}
`
}

export function pageHeaderSectionTsx(): string {
  return `import { Typography } from 'antd'
import type { ReactNode } from 'react'

export type PageHeaderSectionProps = {
  title: string
  description?: ReactNode
  extra?: ReactNode
}

/** 页面标题区：标题 + 说明 + 右侧主操作 */
export function PageHeaderSection(props: PageHeaderSectionProps) {
  const { title, description, extra } = props
  return (
    <div className="admin-page-header">
      <div className="admin-page-header-main">
        <Typography.Title level={3} className="admin-page-header-title">
          {title}
        </Typography.Title>
        {description ? <div className="admin-page-header-desc">{description}</div> : null}
      </div>
      {extra ? <div className="admin-page-header-extra">{extra}</div> : null}
    </div>
  )
}
`
}

export function searchPanelTsx(): string {
  return `import { Button, Card, Col, Form, Row, Space } from 'antd'
import type { FormInstance } from 'antd/es/form'
import type { ReactNode } from 'react'
import { t } from '../../i18n/strings'

export type SearchPanelProps = {
  /** 每个筛选项应为带 key 的 Col+Form.Item 片段 */
  fieldNodes: ReactNode[]
  form: FormInstance
  onSearch: () => void
  onReset: () => void
  title?: string
}

/** 筛选区：24 栅格 + label/input 横向对齐，全量展示 */
export function SearchPanel(props: SearchPanelProps) {
  const { fieldNodes, form, onSearch, onReset, title = t('crud.search.title') } = props
  const list = Array.isArray(fieldNodes) ? fieldNodes : []

  return (
    <Card className="admin-search-panel" size="small" title={title} styles={{ body: { padding: '16px 20px 20px' } }}>
      <Form
        form={form}
        layout="horizontal"
        labelCol={{ flex: '0 0 88px' }}
        wrapperCol={{ flex: '1 1 auto' }}
        labelAlign="right"
        colon={false}
        className="admin-search-form-grid"
        onFinish={onSearch}
      >
        <Row gutter={[16, 16]}>{list}</Row>
        <Row>
          <Col xs={24} className="admin-search-actions">
            <Space>
              <Button type="primary" htmlType="submit" size="large">
                {t('crud.search.query')}
              </Button>
              <Button
                size="large"
                onClick={() => {
                  form.resetFields()
                  onReset()
                }}
              >
                {t('crud.search.reset')}
              </Button>
            </Space>
          </Col>
        </Row>
      </Form>
    </Card>
  )
}
`
}

export function tablePanelTsx(): string {
  return `import { Button, Card, Empty, Space, Table, Typography } from 'antd'
import type { TableProps } from 'antd'
import { t } from '../../i18n/strings'

export type TablePanelProps<T extends object> = {
  title?: string
  tableProps: TableProps<T>
  onEmptyCreate?: () => void
  canCreate?: boolean
}

/** 表格区：全宽，在搜索区下方 */
export function TablePanel<T extends object>(props: TablePanelProps<T>) {
  const { title = t('crud.table.title'), tableProps, onEmptyCreate, canCreate = true } = props
  const emptyText = (
    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="">
      <Space orientation="vertical" size="small">
        <Typography.Text type="secondary">{t('crud.table.empty.hint')}</Typography.Text>
        <Button type="primary" disabled={!canCreate} onClick={onEmptyCreate}>
          {t('crud.table.empty.add')}
        </Button>
      </Space>
    </Empty>
  )

  return (
    <Card className="admin-table-panel" size="small" title={title} styles={{ body: { padding: 16 } }}>
      <Table<T>
        className="admin-data-table"
        size="small"
        {...tableProps}
        locale={{
          ...tableProps.locale,
          emptyText
        }}
      />
    </Card>
  )
}
`
}

export function crudFormDrawerTsx(): string {
  return `import { Button, Drawer, Form, Space } from 'antd'
import type { FormInstance } from 'antd/es/form'
import type { ReactNode } from 'react'
import { t } from '../../i18n/strings'

export type CrudFormDrawerProps = {
  open: boolean
  title: string
  form: FormInstance
  onClose: () => void
  onSubmit: () => void | Promise<void>
  children: ReactNode
  width?: number
}

/** 新增 / 编辑表单：统一抽屉 */
export function CrudFormDrawer(props: CrudFormDrawerProps) {
  const { open, title, form, onClose, onSubmit, children, width = 720 } = props
  return (
    <Drawer
      title={title}
      width={width}
      open={open}
      onClose={onClose}
      destroyOnClose
      styles={{ body: { paddingBottom: 80 } }}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>{t('crud.drawer.cancel')}</Button>
            <Button
              type="primary"
              onClick={async () => {
                try {
                  await form.validateFields()
                  await onSubmit()
                } catch {
                  /* 校验未通过时保持抽屉打开 */
                }
              }}
            >
              {t('crud.drawer.ok')}
            </Button>
          </Space>
        </div>
      }
    >
      <Form form={form} layout="vertical" style={{ marginTop: 8 }}>
        {children}
      </Form>
    </Drawer>
  )
}
`
}

export function pageComponentsIndexTs(): string {
  return `export { PageContainer } from './PageContainer'
export { PageHeaderSection } from './PageHeaderSection'
export type { PageHeaderSectionProps } from './PageHeaderSection'
export { SearchPanel } from './SearchPanel'
export type { SearchPanelProps } from './SearchPanel'
export { TablePanel } from './TablePanel'
export type { TablePanelProps } from './TablePanel'
export { CrudFormDrawer } from './CrudFormDrawer'
export type { CrudFormDrawerProps } from './CrudFormDrawer'
`
}
