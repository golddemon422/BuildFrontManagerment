import { Card, Typography } from 'antd'
import { CheckCircleFilled } from '@ant-design/icons'
import { getConsoleMessages } from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'

export type ModuleSelectCardProps = {
  name: string
  code: string
  summary: string
  isSelected: boolean
  onToggle: () => void
}

export function ModuleSelectCard(props: ModuleSelectCardProps) {
  const { name, code, summary, isSelected, onToggle } = props
  const intl = getConsoleMessages(useGeneratorStore((s) => s.draft.locale ?? 'zh'))

  const ariaLabel = `${name}, ${intl.cardCodeLabel} ${code}. ${
    isSelected ? intl.modulePickerAriaSelected : intl.modulePickerAriaUnselected
  }`

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
      aria-label={ariaLabel}
      className={[
        'gen-module-card',
        'gen-module-select-card',
        isSelected ? 'gen-module-card--selected' : 'gen-module-card--unselected'
      ].join(' ')}
      variant="borderless"
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onToggle()
        }
      }}
    >
      <div className="gen-module-select-card-inner">
        {isSelected ? (
          <div className="gen-module-card-selected-tag" aria-hidden>
            <CheckCircleFilled className="gen-module-card-check-icon" />
            {intl.cardBadgeSelected}
          </div>
        ) : (
          <div className="gen-module-card-corner-hint" aria-hidden>
            {intl.cardCornerJoin}
          </div>
        )}

        <div className="gen-module-card-top">
          <div className="gen-module-card-heading">
            <Typography.Text strong className="gen-module-card-title">
              {name}
            </Typography.Text>
            <div className="gen-module-card-code-row">
              <span className="gen-module-card-code-label">{intl.cardCodeLabel}</span>
              <code className="gen-module-card-code">{code}</code>
            </div>
          </div>
        </div>

        <div className="gen-module-card-desc">{summary}</div>

        <Typography.Text className="gen-module-card-hint" type={isSelected ? 'success' : 'secondary'}>
          {isSelected ? intl.cardHintIn : intl.cardHintOut}
        </Typography.Text>
      </div>

      {isSelected ? (
        <div className="gen-module-select-state-bar" role="status" aria-live="polite">
          <CheckCircleFilled className="gen-module-select-state-bar-icon" aria-hidden />
          <span>{intl.cardStateBar}</span>
        </div>
      ) : (
        <div className="gen-module-select-invite-bar" aria-hidden>
          {intl.cardInviteBar}
        </div>
      )}
    </Card>
  )
}
