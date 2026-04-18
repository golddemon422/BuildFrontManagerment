import { Button, Card, Collapse, Input, Select, Space, Typography, Divider } from 'antd'
import { useMemo, useState } from 'react'
import { CheckCircleFilled } from '@ant-design/icons'
import { getBusinessGroupSelectOptions, localizeBusinessGroupName } from '../../i18n/businessGroupsLocale'
import { getLocalizedCoreModules } from '../../constants/generatorConstants'
import { getConsoleMessages, fillTemplate } from '../../i18n/consoleMessages'
import { localizeModuleName } from '../../i18n/moduleCatalogEn'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import type { GeneratorFieldSchema, GeneratorModuleGroupSchema } from '../../types/generatorSchema'
import { recommendModulesByProjectName } from '../../utils/recommendModules'
import { sortGroupsCanonical } from '../../utils/schemaGroups'
import { ModuleGridSelector } from './ModuleGridSelector'
import { RecommendedModulesPanel } from './RecommendedModulesPanel'

export function ModulePicker(props: {
  projectName: string
  groups: GeneratorModuleGroupSchema[]
  onToggleBuiltIn: (code: string) => void
  onAddCustomModule: (
    name: string,
    code: string,
    initialFields?: GeneratorFieldSchema[],
    groupCode?: string
  ) => boolean
  onRemoveModule: (code: string) => void
}) {
  const { projectName, groups, onToggleBuiltIn, onAddCustomModule, onRemoveModule } = props
  const loc = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(loc)

  const modules = useMemo(() => groups.flatMap((g) => g.modules), [groups])

  const selectedCodes = useMemo(() => new Set(modules.map((m) => m.code)), [modules])
  const customModules = useMemo(() => modules.filter((m) => !m.builtIn), [modules])

  const coreItems = useMemo(() => getLocalizedCoreModules(loc), [loc])

  const coreCodes = useMemo(() => new Set(coreItems.map((m) => m.code)), [coreItems])

  const selectedCoreCount = useMemo(
    () => modules.filter((m) => coreCodes.has(m.code)).length,
    [modules, coreCodes]
  )

  const recommendResult = useMemo(() => recommendModulesByProjectName(projectName, loc), [projectName, loc])

  const businessGroupOptions = useMemo(() => getBusinessGroupSelectOptions(loc), [loc])

  const [customName, setCustomName] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [customGroupCode, setCustomGroupCode] = useState<string>('misc')

  const selectedBuckets = useMemo(
    () => sortGroupsCanonical(groups.filter((g) => g.modules.length > 0)),
    [groups]
  )

  return (
    <Space orientation="vertical" size={24} style={{ width: '100%' }}>
      <ModuleGridSelector
        items={coreItems}
        selectedCodes={selectedCodes}
        onToggle={onToggleBuiltIn}
        selectedInGridCount={selectedCoreCount}
        headingId="gen-module-core-heading"
      />

      <RecommendedModulesPanel
        recommendation={recommendResult}
        projectName={projectName}
        selectedCodes={selectedCodes}
        onToggleBuiltIn={onToggleBuiltIn}
        onAddCustomModuleWithFields={(name, code, fields, groupCode) =>
          onAddCustomModule(name, code, fields, groupCode)
        }
        onRemoveModule={onRemoveModule}
      />

      <Divider style={{ margin: 0 }} />

      <Typography.Title level={5} className="gen-module-section-title" style={{ marginBottom: 12 }}>
        {intl.customModuleHeading}
      </Typography.Title>

      <Card size="small" className="gen-module-card gen-module-card--unselected" style={{ cursor: 'default' }}>
        <Space orientation="vertical" size={12} style={{ width: '100%' }}>
          <Space wrap>
            <Input
              placeholder={intl.phCustomModuleName}
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              style={{ width: 260 }}
            />
            <Input
              placeholder={intl.phCustomModuleCode}
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              style={{ width: 220 }}
            />
            <Select
              aria-label={intl.groupSelectAria}
              style={{ width: 200 }}
              options={businessGroupOptions}
              value={customGroupCode}
              onChange={setCustomGroupCode}
            />
            <Button
              type="primary"
              onClick={() => {
                const ok = onAddCustomModule(customName, customCode, undefined, customGroupCode)
                if (ok) {
                  setCustomName('')
                  setCustomCode('')
                  setCustomGroupCode('misc')
                }
              }}
            >
              {intl.btnAdd}
            </Button>
          </Space>
          <Typography.Text type="secondary">{intl.customHint}</Typography.Text>

          {customModules.length === 0 ? (
            <Typography.Text type="secondary">{intl.noCustomModules}</Typography.Text>
          ) : (
            <div className="gen-module-grid gen-module-grid--custom">
              {customModules.map((m) => (
                <Card
                  key={m.code}
                  size="small"
                  className="gen-module-card gen-module-card--selected gen-module-card--static"
                  style={{ cursor: 'default' }}
                >
                  <div className="gen-module-card-selected-tag">
                    <CheckCircleFilled className="gen-module-card-check-icon" />
                    {intl.joinedTag}
                  </div>

                  <div className="gen-module-card-top">
                    <div>
                      <Typography.Text strong className="gen-module-card-title">
                        {localizeModuleName(m.code, m.name, loc)}
                      </Typography.Text>
                      <div className="gen-module-card-code">
                        {intl.cardCodeLabel}：{m.code}
                      </div>
                    </div>
                    <div style={{ flex: 1 }} />
                  </div>

                  <div className="gen-module-card-desc">{intl.joinedCustomHint}</div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                    <Button
                      danger
                      onClick={(e) => {
                        e.stopPropagation()
                        onRemoveModule(m.code)
                      }}
                    >
                      {intl.btnDelete}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Space>
      </Card>

      <Divider style={{ margin: 0 }} />

      <Typography.Title level={5} className="gen-module-section-title" style={{ marginBottom: 12 }}>
        {intl.selectedByGroupTitle}
      </Typography.Title>

      {selectedBuckets.length === 0 ? (
        <Typography.Text type="secondary">{intl.pickModuleFirst}</Typography.Text>
      ) : (
        <Collapse
          bordered={false}
          defaultActiveKey={selectedBuckets.map((g) => g.code)}
          style={{ background: 'transparent' }}
          items={selectedBuckets.map((g) => ({
            key: g.code,
            label: (
              <Space>
                <Typography.Text strong>{localizeBusinessGroupName(g.code, g.name, loc)}</Typography.Text>
                <Typography.Text type="secondary">
                  {fillTemplate(intl.modulesInGroup, { n: g.modules.length })}
                </Typography.Text>
              </Space>
            ),
            children: (
              <div className="gen-module-grid gen-module-grid--selector">
                {g.modules.map((m) => (
                  <Card
                    key={m.code}
                    size="small"
                    className="gen-module-card gen-module-card--selected gen-module-card--static"
                  >
                    <div className="gen-module-card-top">
                      <div>
                        <Typography.Text strong className="gen-module-card-title">
                          {localizeModuleName(m.code, m.name, loc)}
                        </Typography.Text>
                        <div className="gen-module-card-code">
                          {intl.cardCodeLabel}：{m.code}
                        </div>
                      </div>
                      <div style={{ flex: 1 }} />
                    </div>
                    <div className="gen-module-card-desc">
                      {m.builtIn ? intl.typeBuiltin : intl.typeCustom} ·{' '}
                      {fillTemplate(intl.nFields, { n: m.fields.length })}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                      <Button
                        danger
                        size="small"
                        onClick={() => {
                          if (m.builtIn && coreCodes.has(m.code)) onToggleBuiltIn(m.code)
                          else onRemoveModule(m.code)
                        }}
                      >
                        {intl.btnRemove}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )
          }))}
        />
      )}
    </Space>
  )
}
