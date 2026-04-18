import { Alert, Button, Card, Input, Space, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { getConsoleMessages } from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'

export function SchemaPreview(props: { schema: unknown; generated?: boolean }) {
  const { schema, generated } = props
  const intl = getConsoleMessages(useGeneratorStore((s) => s.draft.locale ?? 'zh'))
  const json = useMemo(() => JSON.stringify(schema, null, 2), [schema])
  const [copied, setCopied] = useState(false)

  return (
    <Card
      size="small"
      title={<Typography.Text strong>{intl.schemaPreviewTitle}</Typography.Text>}
      extra={
        <Space>
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(json)
                setCopied(true)
                window.setTimeout(() => setCopied(false), 1500)
              } catch {
                // ignore clipboard errors
              }
            }}
          >
            {copied ? intl.schemaCopied : intl.schemaCopy}
          </Button>
        </Space>
      }
    >
      {generated ? (
        <Alert
          type="success"
          showIcon
          title={intl.schemaSavedTitle}
          description={intl.schemaSavedDesc}
          style={{ marginBottom: 12 }}
        />
      ) : null}
      <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 12 }}>
        {intl.schemaLead}
      </Typography.Text>
      <Input.TextArea
        value={json}
        autoSize={{ minRows: 14, maxRows: 20 }}
        readOnly
        style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: 12
        }}
      />
    </Card>
  )
}
