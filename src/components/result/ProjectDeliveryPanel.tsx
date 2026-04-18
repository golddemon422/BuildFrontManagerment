import { DownloadOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { Alert, Button, Card, Descriptions, Space, Spin, Tag, Typography, message } from 'antd'
import { saveAs } from 'file-saver'
import { useMemo, useState } from 'react'
import {
  getConsoleMessages,
  getDeliveryStackDescription,
  getFrontendStackCardCopy,
  localizeGeneratorCompleteness,
  type ConsoleMessages
} from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import { generateProjectFromSchema, sanitizeForPathSegment, zipBaseName, zipProjectFiles } from '../../generator'
import { listStackCompleteness } from '../../generator/templates/registry'
import type { FrontendStackCode, GeneratorSchema } from '../../types/generatorSchema'
import { getFlatModules, getTotalModuleCount } from '../../utils/schemaGroups'

type Props = {
  schema: GeneratorSchema
}

function stackMainPathsLine(stack: FrontendStackCode, intl: ConsoleMessages): string {
  switch (stack) {
    case 'react-ts-antd':
      return intl.pathMainReactTs
    case 'react-js-antd':
      return intl.pathMainReactJs
    case 'vue3-ts-element-plus':
      return intl.pathMainVueTs
    case 'vue3-js-element-plus':
      return intl.pathMainVueJs
    default:
      return intl.pathMainDefault
  }
}

export function ProjectDeliveryPanel(props: Props) {
  const { schema } = props
  const consoleLocale = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(consoleLocale)
  const stackCard = getFrontendStackCardCopy(consoleLocale, schema.frontendStack)
  const [loading, setLoading] = useState(false)
  const [lastZipName, setLastZipName] = useState<string | null>(null)
  const [lastFileCount, setLastFileCount] = useState(0)
  const [lastCompleteness, setLastCompleteness] = useState<string | null>(null)

  const summary = useMemo(() => {
    const flat = getFlatModules(schema)
    const fieldTotal = flat.reduce((n, m) => n + m.fields.length, 0)
    const groupCount = schema.groups.filter((g) => g.modules.length > 0).length
    return {
      projectName: schema.projectName.trim() || intl.unnamed,
      stack: schema.frontendStack,
      moduleCount: flat.length,
      groupCount,
      fieldTotal
    }
  }, [schema, intl.unnamed])

  const completeness = listStackCompleteness()[schema.frontendStack]

  const pathPreviewItems = useMemo(
    () => [
      'package.json',
      intl.pathVite,
      'README.md',
      'src/generated/schema.json',
      stackMainPathsLine(schema.frontendStack, intl)
    ],
    [schema.frontendStack, intl]
  )

  const completenessLabel =
    completeness === 'full' ? intl.dlTemplateFull : completeness === 'stub' ? intl.dlTemplateStub : intl.dlTemplatePartial

  const handleGenerateZip = async () => {
    if (!getTotalModuleCount(schema)) {
      message.warning(intl.warnNoModule)
      return
    }
    setLoading(true)
    setLastZipName(null)
    setLastCompleteness(null)
    try {
      const result = generateProjectFromSchema(schema)
      const root = zipBaseName(sanitizeForPathSegment(schema.projectName || 'project'), schema.frontendStack)
      const blob = await zipProjectFiles(result.files, root)
      const filename = `${root}.zip`
      saveAs(blob, filename)
      setLastZipName(filename)
      setLastFileCount(Object.keys(result.files).length)
      setLastCompleteness(result.meta.completeness)
      message.success(intl.zipOk)
    } catch (e) {
      console.error(e)
      message.error(intl.zipFail)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card
      size="small"
      title={
        <Space>
          <ThunderboltOutlined />
          <Typography.Text strong>{intl.deliveryCardTitle}</Typography.Text>
        </Space>
      }
    >
      <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
        <Alert type="info" showIcon title={intl.deliveryAlertTitle} description={intl.deliveryAlertDesc} />

        <Descriptions bordered size="small" column={1}>
          <Descriptions.Item label={intl.dlProject}>{summary.projectName}</Descriptions.Item>
          <Descriptions.Item label={intl.dlStack}>
            <Space wrap align="center">
              <Tag color="blue">{stackCard.title}</Tag>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {summary.stack}
              </Typography.Text>
              <Tag color={completeness === 'full' ? 'success' : 'warning'}>
                {intl.dlStackTagPrefix}
                {completenessLabel}
              </Tag>
            </Space>
          </Descriptions.Item>
          <Descriptions.Item label={intl.dlGroups}>{summary.groupCount}</Descriptions.Item>
          <Descriptions.Item label={intl.dlModules}>{summary.moduleCount}</Descriptions.Item>
          <Descriptions.Item label={intl.dlFields}>{summary.fieldTotal}</Descriptions.Item>
        </Descriptions>

        <div>
          <Button type="primary" icon={<DownloadOutlined />} loading={loading} onClick={handleGenerateZip}>
            {intl.btnZip}
          </Button>
          {loading ? <Spin style={{ marginLeft: 12 }} description={intl.zipping} /> : null}
        </div>

        {lastZipName ? (
          <Alert
            type="success"
            showIcon
            title={intl.lastDownload}
            description={
              <Space orientation="vertical" size="small">
                <Typography.Text>
                  {intl.fileName}
                  {lastZipName}
                </Typography.Text>
                <Typography.Text type="secondary">
                  {intl.fileCount}
                  {lastFileCount}
                </Typography.Text>
                {lastCompleteness ? (
                  <Typography.Text type="secondary">
                    {intl.genMarker}
                    {localizeGeneratorCompleteness(lastCompleteness, intl)}
                  </Typography.Text>
                ) : null}
                <Typography.Paragraph style={{ marginBottom: 0 }}>
                  {getDeliveryStackDescription(schema.frontendStack, intl)}
                </Typography.Paragraph>
                <Typography.Paragraph strong style={{ marginBottom: 0 }}>
                  {intl.unzipHint}
                </Typography.Paragraph>
                <Typography.Paragraph code style={{ marginBottom: 0 }}>
                  npm install
                </Typography.Paragraph>
                <Typography.Paragraph code style={{ marginBottom: 0 }}>
                  npm run dev
                </Typography.Paragraph>
              </Space>
            }
          />
        ) : null}

        <Typography.Title level={5}>{intl.pathPreviewTitle}</Typography.Title>
        <div
          style={{
            border: '1px solid var(--ant-color-border, #f0f0f0)',
            borderRadius: 8,
            overflow: 'hidden',
            background: 'var(--ant-color-bg-container, #fff)'
          }}
        >
          {pathPreviewItems.map((item, index) => (
            <div
              key={index + '-' + item}
              style={{
                padding: '8px 16px',
                fontSize: 14,
                lineHeight: 1.5715,
                borderBottom:
                  index < pathPreviewItems.length - 1
                    ? '1px solid var(--ant-color-border-secondary, #f0f0f0)'
                    : undefined
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </Space>
    </Card>
  )
}
