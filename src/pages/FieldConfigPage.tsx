import { Card, Tabs, Typography, message } from 'antd'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { WizardFooter } from '../components/layout/WizardFooter'
import { FieldEditor } from '../components/fields/FieldEditor'
import { useGeneratorStore } from '../store/useGeneratorStore'
import { localizeModuleName } from '../i18n/moduleCatalogEn'
import { getConsoleMessages, fillTemplate } from '../i18n/consoleMessages'
import { getFlatModules } from '../utils/schemaGroups'

export function FieldConfigPage() {
  const navigate = useNavigate()
  const {
    draft,
    activeModuleCode,
    setActiveModuleCode,
    addField,
    updateField,
    deleteField
  } = useGeneratorStore()
  const intl = getConsoleMessages(draft.locale ?? 'zh')

  const modules = getFlatModules(draft)
  const canNext = modules.length > 0

  useEffect(() => {
    if (!activeModuleCode && modules[0]?.code) {
      setActiveModuleCode(modules[0].code)
    }
  }, [activeModuleCode, modules, setActiveModuleCode])

  if (!canNext) {
    return (
      <div>
        <Typography.Title level={2} style={{ marginBottom: 8 }}>
          {intl.fieldEmptyTitle}
        </Typography.Title>
        <Typography.Text type="secondary">{intl.fieldEmptyLead}</Typography.Text>
        <div style={{ height: 24 }} />
        <Card size="small">
          <WizardFooter
            onBack={() => navigate('/modules')}
            onNext={() => navigate('/modules')}
            nextDisabled={false}
            nextText={intl.fieldNextPickModules}
          />
        </Card>
      </div>
    )
  }

  const activeCode = activeModuleCode ?? modules[0].code
  const activeModule = modules.find((m) => m.code === activeCode) ?? modules[0]

  return (
    <div>
      <Typography.Title level={2} style={{ marginBottom: 8 }}>
        {intl.fieldConfigTitle}
      </Typography.Title>
      <Typography.Text type="secondary">{intl.fieldConfigLead}</Typography.Text>

      <div style={{ height: 16 }} />

      <Card
        size="small"
        title={intl.fieldConfigCardTitle}
        extra={
          <Typography.Text type="secondary">
            {fillTemplate(intl.fieldConfigActiveModule, {
              name: localizeModuleName(activeModule.code, activeModule.name, draft.locale ?? 'zh')
            })}
          </Typography.Text>
        }
      >
        <Tabs
          destroyOnHidden
          activeKey={activeCode}
          onChange={(key) => {
            setActiveModuleCode(key)
          }}
          items={modules.map((m) => ({
            key: m.code,
            label: localizeModuleName(m.code, m.name, draft.locale ?? 'zh'),
            children: (
              <FieldEditor
                key={m.code}
                module={m}
                projectName={draft.projectName}
                onAddField={(_moduleCode, field) => {
                  addField(_moduleCode, field)
                }}
                onUpdateField={(moduleCode, fieldIndex, patch) => {
                  updateField(moduleCode, fieldIndex, patch)
                }}
                onDeleteField={(moduleCode, fieldIndex) => {
                  deleteField(moduleCode, fieldIndex)
                  message.success(intl.fieldDeleted)
                }}
              />
            )
          }))}
        />
      </Card>

      <WizardFooter
        onBack={() => navigate('/modules')}
        onNext={() => navigate('/result')}
        nextDisabled={!canNext}
        nextText={intl.nextToResult}
      />
    </div>
  )
}
