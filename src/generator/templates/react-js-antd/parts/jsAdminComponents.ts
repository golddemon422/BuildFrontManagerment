export function pageContainerJsx(): string {
  return `/** 主内容区全宽容器 */
export function PageContainer(props) {
  return <div className="admin-page-container">{props.children}</div>
}
`
}

export function pageHeaderSectionJsx(): string {
  return `import { Typography } from 'antd'

export function PageHeaderSection(props) {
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

export function searchPanelJsx(): string {
  return `import { Button, Card, Col, Form, Row, Space } from 'antd'
import { t } from '../../i18n/strings'

export function SearchPanel(props) {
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

export function tablePanelJsx(): string {
  return `import { Button, Card, Empty, Space, Table, Typography } from 'antd'
import { t } from '../../i18n/strings'

export function TablePanel(props) {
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
      <Table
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

export function crudFormDrawerJsx(): string {
  return `import { Button, Drawer, Form, Space } from 'antd'
import { t } from '../../i18n/strings'

export function CrudFormDrawer(props) {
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

export function pageComponentsIndexJs(): string {
  return `export { PageContainer } from './PageContainer'
export { PageHeaderSection } from './PageHeaderSection'
export { SearchPanel } from './SearchPanel'
export { TablePanel } from './TablePanel'
export { CrudFormDrawer } from './CrudFormDrawer'
`
}
