import { Button, Space } from 'antd'
import { getConsoleMessages } from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'

export function WizardFooter(props: {
  onBack?: () => void
  onNext?: () => void
  backText?: string
  nextText?: string
  nextDisabled?: boolean
}) {
  const locale = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(locale)
  const { onBack, onNext, backText = intl.wizardBack, nextText = intl.wizardNext, nextDisabled } = props
  return (
    <div style={{ marginTop: 24 }}>
      <Space>
        {onBack ? (
          <Button onClick={onBack}>{backText}</Button>
        ) : (
          <span />
        )}
        {onNext ? (
          <Button type="primary" onClick={onNext} disabled={nextDisabled}>
            {nextText}
          </Button>
        ) : null}
      </Space>
    </div>
  )
}
