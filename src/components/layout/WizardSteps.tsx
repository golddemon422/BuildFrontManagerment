import { Steps } from 'antd'
import { useLocation } from 'react-router-dom'
import { getConsoleMessages } from '../../i18n/consoleMessages'
import { useGeneratorStore } from '../../store/useGeneratorStore'

const stepRoutes: Array<{ key: string; path: string }> = [
  { key: 'create', path: '/create' },
  { key: 'modules', path: '/modules' },
  { key: 'fields', path: '/fields' },
  { key: 'result', path: '/result' }
]

const getCurrentStepIndex = (pathname: string) => {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  const idx = stepRoutes.findIndex((s) => normalized.endsWith(s.path))
  return idx === -1 ? 0 : idx
}

export function WizardSteps() {
  const location = useLocation()
  const current = getCurrentStepIndex(location.pathname)
  const locale = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const t = getConsoleMessages(locale)

  return (
    <Steps
      size="small"
      current={current}
      items={[
        { title: t.stepCreate },
        { title: t.stepModules },
        { title: t.stepFields },
        { title: t.stepResult }
      ]}
    />
  )
}

