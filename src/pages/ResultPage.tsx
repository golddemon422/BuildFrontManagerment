import { Space, Typography } from 'antd'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProjectDeliveryPanel } from '../components/result/ProjectDeliveryPanel'
import { SchemaPreview } from '../components/schema/SchemaPreview'
import { WizardFooter } from '../components/layout/WizardFooter'
import { useGeneratorStore } from '../store/useGeneratorStore'
import { getConsoleMessages } from '../i18n/consoleMessages'
import { normalizeSchema } from '../utils/normalizeSchema'

export function ResultPage() {
  const navigate = useNavigate()
  const { draft, generated, generate } = useGeneratorStore()
  const intl = getConsoleMessages(draft.locale ?? 'zh')

  const previewSchema = useMemo(() => normalizeSchema(draft), [draft])
  const snapshotSchema = useMemo(() => generated.schema ?? previewSchema, [generated.schema, previewSchema])

  return (
    <div>
      <Typography.Title level={2} style={{ marginBottom: 8 }}>
        {intl.resultTitle}
      </Typography.Title>
      <Typography.Text type="secondary">{intl.resultLead}</Typography.Text>

      <div style={{ height: 16 }} />

      <Space orientation="vertical" size="large" style={{ width: '100%' }}>
        <ProjectDeliveryPanel schema={snapshotSchema} />

        <SchemaPreview schema={snapshotSchema} generated={!!generated.generatedAt} />
      </Space>

      <div style={{ height: 24 }} />

      <WizardFooter
        onBack={() => {
          navigate('/fields')
        }}
        onNext={() => {
          generate()
        }}
        backText={intl.resultBackEdit}
        nextText={intl.resultRefresh}
        nextDisabled={draft.projectName.trim().length === 0}
      />
    </div>
  )
}
