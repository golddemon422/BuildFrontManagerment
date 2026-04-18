import { Tag, Typography } from 'antd'
import { getConsoleMessages, fillTemplate } from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import { ModuleSelectCard } from './ModuleSelectCard'

export type ModuleGridItem = {
  name: string
  code: string
  summary: string
}

export function ModuleGridSelector(props: {
  items: ModuleGridItem[]
  selectedCodes: Set<string>
  onToggle: (code: string) => void
  selectedInGridCount: number
  panelTitle?: string
  panelSubtitle?: string
  headingId?: string
  groupAriaLabel?: string
}) {
  const locale = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(locale)
  const {
    items,
    selectedCodes,
    onToggle,
    selectedInGridCount,
    panelTitle = intl.corePanelTitle,
    panelSubtitle = intl.corePanelSubtitle,
    headingId = 'gen-module-select-heading',
    groupAriaLabel = intl.coreAriaLabel
  } = props

  const selectedTag = fillTemplate(intl.gridSelectedTag, {
    cur: selectedInGridCount,
    total: items.length
  })

  return (
    <section className="gen-module-select-section" aria-labelledby={headingId}>
      <div className="gen-module-section-header gen-module-section-header--panel">
        <div className="gen-module-section-header-main">
          <Typography.Title id={headingId} level={4} className="gen-module-panel-title">
            {panelTitle}
          </Typography.Title>
          <Typography.Text type="secondary" className="gen-module-panel-subtitle">
            {panelSubtitle}
          </Typography.Text>
        </div>
        <Tag className="gen-module-select-count" color={selectedInGridCount > 0 ? 'blue' : 'default'}>
          {selectedTag}
        </Tag>
      </div>

      <div className="gen-module-grid gen-module-grid--selector" role="group" aria-label={groupAriaLabel}>
        {items.map((m) => (
          <ModuleSelectCard
            key={m.code}
            name={m.name}
            code={m.code}
            summary={m.summary}
            isSelected={selectedCodes.has(m.code)}
            onToggle={() => onToggle(m.code)}
          />
        ))}
      </div>
    </section>
  )
}
