import { BulbOutlined, ImportOutlined, PlusOutlined } from '@ant-design/icons'
import { Alert, Button, Card, Space, Tag, Typography, message } from 'antd'
import { useMemo } from 'react'
import { displayFieldLabel } from '../../i18n/fieldSeedLabelsEn'
import {
  fillTemplate,
  getConsoleMessages,
  getFieldTypeLabel,
  getFieldVisibilityShortLabels
} from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import { recommendFieldsForModule } from '../../utils/recommendFields'
import type { GeneratorFieldSchema } from '../../types/generatorSchema'

function visibilityTags(intl: ReturnType<typeof getConsoleMessages>, f: GeneratorFieldSchema): string[] {
  const short = getFieldVisibilityShortLabels(intl)
  const tags: string[] = []
  if (f.table) tags.push(short.table)
  if (f.form) tags.push(short.form)
  if (f.search) tags.push(short.search)
  return tags
}

export function RecommendedFieldsPanel(props: {
  moduleName: string
  moduleCode: string
  projectName?: string
  existingFieldKeys: Set<string>
  hasExistingFields: boolean
  onImportOne: (field: GeneratorFieldSchema) => void
  onImportAll: (fields: GeneratorFieldSchema[]) => void
}) {
  const { moduleName, moduleCode, projectName, existingFieldKeys, hasExistingFields, onImportOne, onImportAll } =
    props

  const loc = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(loc)

  const recommendation = useMemo(
    () => recommendFieldsForModule({ moduleName, moduleCode, projectName, locale: loc }),
    [moduleName, moduleCode, projectName, loc]
  )

  const pending = useMemo(
    () => recommendation.fields.filter((f) => !existingFieldKeys.has(f.key)),
    [recommendation.fields, existingFieldKeys]
  )

  const handleImportAll = () => {
    if (pending.length === 0) {
      message.info(intl.recFieldAllImported)
      return
    }
    onImportAll(pending)
    message.success(fillTemplate(intl.recFieldImportedN, { n: pending.length }))
  }

  return (
    <Card size="small" className="gen-field-recommend-panel">
      <Space orientation="vertical" size={16} style={{ width: '100%' }}>
        <div>
          <Typography.Title level={5} style={{ marginTop: 0, marginBottom: 8 }}>
            <BulbOutlined style={{ marginRight: 8, color: 'var(--ant-color-primary)' }} />
            {hasExistingFields ? intl.recFieldTitleHas : intl.recFieldTitleEmpty}
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 8 }}>
            {intl.recFieldLead}
          </Typography.Paragraph>
          {hasExistingFields ? (
            <Alert
              type="info"
              showIcon
              title={intl.recFieldAlertHasTitle}
              description={intl.recFieldAlertHasDesc}
              style={{ marginBottom: 0 }}
            />
          ) : (
            <Alert
              type="success"
              showIcon
              title={intl.recFieldAlertEmptyTitle}
              description={intl.recFieldAlertEmptyDesc}
              style={{ marginBottom: 0 }}
            />
          )}
          <Typography.Text type="secondary" style={{ fontSize: 13, display: 'block', marginTop: 12 }}>
            <Typography.Text strong style={{ color: 'rgba(0,0,0,0.75)' }}>
              {intl.recFieldSource}
            </Typography.Text>{' '}
            {recommendation.sourceLabel}
            {recommendation.sourceDetail ? (
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {' '}
                （{recommendation.sourceDetail}）
              </Typography.Text>
            ) : null}
          </Typography.Text>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="primary" icon={<ImportOutlined />} disabled={pending.length === 0} onClick={handleImportAll}>
            {fillTemplate(intl.recFieldImportAll, { n: pending.length })}
          </Button>
        </div>

        {pending.length === 0 ? (
          <Typography.Text type="secondary">{intl.recFieldNoneLeft}</Typography.Text>
        ) : (
          <div className="gen-field-recommend-grid">
            {pending.map((f) => (
              <Card key={`${moduleCode}-${f.key}`} size="small" className="gen-field-recommend-card" variant="borderless">
                <div className="gen-field-recommend-card-head">
                  <Typography.Text strong style={{ fontSize: 15 }}>
                    {displayFieldLabel(moduleCode, f.key, f.label, loc)}
                  </Typography.Text>
                  <Typography.Text type="secondary" className="gen-field-recommend-code">
                    {fillTemplate(intl.recFieldInternalKey, { key: f.key })}
                  </Typography.Text>
                </div>
                <div className="gen-field-recommend-meta">
                  <Tag color="blue">
                    {intl.recFieldTypePrefix}
                    {getFieldTypeLabel(intl, f.type)}
                  </Tag>
                  {visibilityTags(intl, f).map((tag) => (
                    <Tag key={tag} color="default">
                      {tag}
                    </Tag>
                  ))}
                </div>
                <Button
                  type="primary"
                  ghost
                  size="small"
                  icon={<PlusOutlined />}
                  onClick={() => {
                    onImportOne(f)
                    message.success(fillTemplate(intl.recFieldAdded, { label: f.label }))
                  }}
                  style={{ marginTop: 8 }}
                >
                  {intl.recFieldBtnAdd}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </Space>
    </Card>
  )
}
