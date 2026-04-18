import { QuestionCircleOutlined } from '@ant-design/icons'
import { Button, Card, Input, Select, Space, Switch, Tooltip, Typography, message } from 'antd'
import { useMemo, useState } from 'react'
import { displayFieldLabel } from '../../i18n/fieldSeedLabelsEn'
import {
  getConsoleMessages,
  getFieldTypeOptions,
  getFieldVisibilitySwitchMeta
} from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import type { GeneratorFieldSchema, GeneratorFieldType, GeneratorModuleSchema } from '../../types/generatorSchema'
import { RecommendedFieldsPanel } from './RecommendedFieldsPanel'

const DEFAULT_NEW_FIELD: GeneratorFieldSchema = {
  label: '',
  key: '',
  type: 'string',
  table: true,
  form: true,
  search: false
}

function VisibilitySwitch(props: {
  label: string
  description: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  const { label, description, checked, onChange } = props
  return (
    <Space size={6} wrap>
      <Tooltip title={description}>
        <Typography.Text>
          {label}
          <QuestionCircleOutlined style={{ marginLeft: 4, color: 'rgba(0,0,0,0.45)', fontSize: 12 }} />
        </Typography.Text>
      </Tooltip>
      <Switch checked={checked} onChange={onChange} />
    </Space>
  )
}

export function FieldEditor(props: {
  module: GeneratorModuleSchema
  projectName?: string
  onAddField: (moduleCode: string, field?: Partial<GeneratorFieldSchema>) => void
  onUpdateField: (moduleCode: string, fieldIndex: number, patch: Partial<GeneratorFieldSchema>) => void
  onDeleteField: (moduleCode: string, fieldIndex: number) => void
}) {
  const { module, projectName, onAddField, onUpdateField, onDeleteField } = props
  const loc = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(loc)

  const fieldTypes = useMemo(() => getFieldTypeOptions(intl).map((t) => t.value), [intl])
  const fieldTypeOptions = useMemo(() => getFieldTypeOptions(intl), [intl])
  const visibilityMeta = useMemo(() => getFieldVisibilitySwitchMeta(intl), [intl])

  const [newField, setNewField] = useState<GeneratorFieldSchema>(DEFAULT_NEW_FIELD)

  const existingFieldKeys = useMemo(() => new Set(module.fields.map((f) => f.key)), [module.fields])

  return (
    <div>
      <RecommendedFieldsPanel
        moduleName={module.name}
        moduleCode={module.code}
        projectName={projectName}
        existingFieldKeys={existingFieldKeys}
        hasExistingFields={module.fields.length > 0}
        onImportOne={(field) => onAddField(module.code, field)}
        onImportAll={(fields) => fields.forEach((f) => onAddField(module.code, f))}
      />

      <div style={{ height: 20 }} />

      <Typography.Title level={5} style={{ marginBottom: 12 }}>
        {intl.fieldSectionConfigured}
      </Typography.Title>

      {module.fields.length === 0 ? (
        <Typography.Text type="secondary">{intl.fieldNoFields}</Typography.Text>
      ) : (
        <div className="gen-field-list">
          {module.fields.map((f, idx) => (
            <Card key={`${module.code}-${f.key}-${idx}`} size="small" className="gen-field-item">
              <Space orientation="vertical" size={12} style={{ width: '100%' }}>
                <div className="gen-field-item-row">
                  <Input
                    placeholder={intl.phFieldLabel}
                    value={displayFieldLabel(module.code, f.key, f.label, loc)}
                    onChange={(e) => onUpdateField(module.code, idx, { label: e.target.value })}
                    style={{ width: 220 }}
                  />
                  <Input
                    placeholder={intl.phFieldKey}
                    value={f.key}
                    onChange={(e) => onUpdateField(module.code, idx, { key: e.target.value })}
                    style={{ width: 220 }}
                  />
                  <Select
                    value={f.type}
                    options={fieldTypeOptions}
                    style={{ minWidth: 220, maxWidth: 280 }}
                    onChange={(val) => onUpdateField(module.code, idx, { type: val as GeneratorFieldType })}
                  />
                </div>
                <div>
                  <Typography.Text strong style={{ fontSize: 13 }}>
                    {intl.fieldUsageTitle}
                  </Typography.Text>
                  <Typography.Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 8, marginTop: 4 }}>
                    {intl.fieldUsageDesc}
                  </Typography.Paragraph>
                </div>
                <div className="gen-field-switch-row">
                  {visibilityMeta.map((meta) => (
                    <VisibilitySwitch
                      key={meta.fieldKey}
                      label={meta.label}
                      description={meta.description}
                      checked={f[meta.fieldKey]}
                      onChange={(checked) => onUpdateField(module.code, idx, { [meta.fieldKey]: checked })}
                    />
                  ))}
                  <div style={{ flex: 1 }} />
                  <Button danger onClick={() => onDeleteField(module.code, idx)}>
                    {intl.fieldBtnDelete}
                  </Button>
                </div>
              </Space>
            </Card>
          ))}
        </div>
      )}

      <div style={{ height: 20 }} />

      <Typography.Title level={5} style={{ marginBottom: 12 }}>
        {intl.fieldManualSection}
      </Typography.Title>

      <Card size="small" className="gen-field-card">
        <Space orientation="vertical" size={12} style={{ width: '100%' }}>
          <Space wrap>
            <Input
              placeholder={intl.phFieldLabel}
              value={newField.label}
              onChange={(e) => setNewField((s) => ({ ...s, label: e.target.value }))}
              style={{ width: 220 }}
            />
            <Input
              placeholder={intl.phFieldKey}
              value={newField.key}
              onChange={(e) => setNewField((s) => ({ ...s, key: e.target.value }))}
              style={{ width: 220 }}
            />
            <Select
              value={newField.type}
              onChange={(val) => setNewField((s) => ({ ...s, type: val as GeneratorFieldType }))}
              style={{ minWidth: 220, maxWidth: 280 }}
              options={fieldTypeOptions}
            />
          </Space>
          <div>
            <Typography.Text strong style={{ fontSize: 13 }}>
              {intl.fieldUsageTitle}
            </Typography.Text>
            <Typography.Paragraph type="secondary" style={{ fontSize: 12, marginBottom: 8, marginTop: 4 }}>
              {intl.fieldUsageDesc}
            </Typography.Paragraph>
          </div>
          <Space wrap>
            {visibilityMeta.map((meta) => (
              <VisibilitySwitch
                key={meta.fieldKey}
                label={meta.label}
                description={meta.description}
                checked={newField[meta.fieldKey]}
                onChange={(checked) => setNewField((s) => ({ ...s, [meta.fieldKey]: checked }))}
              />
            ))}
            <Button
              type="primary"
              onClick={() => {
                if (!newField.label.trim()) {
                  message.error(intl.fieldErrLabel)
                  return
                }
                if (!newField.key.trim()) {
                  message.error(intl.fieldErrKey)
                  return
                }
                if (!fieldTypes.includes(newField.type)) {
                  message.error(intl.fieldErrType)
                  return
                }
                if (existingFieldKeys.has(newField.key.trim())) {
                  message.error(intl.fieldErrDupKey)
                  return
                }
                onAddField(module.code, newField)
                setNewField({ ...DEFAULT_NEW_FIELD })
              }}
            >
              {intl.fieldBtnAdd}
            </Button>
          </Space>
        </Space>
      </Card>
    </div>
  )
}
