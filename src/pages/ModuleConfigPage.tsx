import { Card, Space, Typography, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { ModulePicker } from '../components/modules/ModulePicker'
import { WizardFooter } from '../components/layout/WizardFooter'
import { useGeneratorStore } from '../store/useGeneratorStore'
import { getConsoleMessages, fillTemplate } from '../i18n/consoleMessages'
import { getFlatModules, getTotalModuleCount } from '../utils/schemaGroups'

export function ModuleConfigPage() {
  const navigate = useNavigate()
  const { draft, toggleBuiltInModule, addCustomModule, removeModule } = useGeneratorStore()
  const intl = getConsoleMessages(draft.locale ?? 'zh')

  const selectedModules = getFlatModules(draft)
  const canNext = selectedModules.length > 0

  const selectedCodes = new Set(selectedModules.map((m) => m.code))
  const groupInUseCount = draft.groups.filter((g) => g.modules.length > 0).length

  const countLine =
    fillTemplate(intl.moduleSelectedCount, { n: getTotalModuleCount(draft) }) +
    (groupInUseCount > 0 ? fillTemplate(intl.moduleGroupsSuffix, { n: groupInUseCount }) : '')

  return (
    <div className="gen-module-config-page">
      <Typography.Title level={2} className="gen-module-config-page-title">
        {intl.moduleConfigTitle}
      </Typography.Title>
      <Typography.Text type="secondary" className="gen-module-config-page-lead">
        {intl.moduleConfigLead}
      </Typography.Text>

      <div className="gen-module-config-page-gap" />

      <Card
        className="gen-module-config-panel"
        title={
          <Space wrap size="middle">
            <span>{intl.moduleAbilityPanel}</span>
            <Typography.Text type="secondary">{countLine}</Typography.Text>
          </Space>
        }
      >
        <ModulePicker
          projectName={draft.projectName}
          groups={draft.groups}
          onToggleBuiltIn={(code) => toggleBuiltInModule(code)}
          onAddCustomModule={(name, code, initialFields, groupCode) => {
            const n = name.trim()
            const c = code.trim()
            if (!n) {
              message.error(intl.moduleErrCustomName)
              return false
            }
            if (!c) {
              message.error(intl.moduleErrCustomCode)
              return false
            }
            if (selectedCodes.has(c)) {
              message.error(intl.moduleErrDupCode)
              return false
            }
            addCustomModule(n, c, initialFields, groupCode)
            return true
          }}
          onRemoveModule={(code) => removeModule(code)}
        />
      </Card>

      <div style={{ height: 24 }} />

      <WizardFooter
        onBack={() => {
          navigate('/create')
        }}
        onNext={() => navigate('/fields')}
        nextDisabled={!canNext}
      />
    </div>
  )
}
