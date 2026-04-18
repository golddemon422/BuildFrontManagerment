import { Layout, Segmented, Typography } from 'antd'
import type { ReactNode } from 'react'
import { WizardSteps } from '../components/layout/WizardSteps'
import { getConsoleMessages } from '../i18n/consoleMessages'
import type { GeneratorLocale } from '../types/generatorSchema'
import { useGeneratorStore } from '../store/useGeneratorStore'

export function GeneratorLayout({ children }: { children: ReactNode }) {
  const locale = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const setLocale = useGeneratorStore((s) => s.setLocale)
  const t = getConsoleMessages(locale)

  return (
    <Layout className="gen-layout">
      <Layout.Header className="gen-header">
        <div className="gen-header-inner">
          <Typography.Title level={5} className="gen-title">
            {t.appTitle}
          </Typography.Title>
          <div className="gen-steps">
            <WizardSteps />
          </div>
          <Segmented<GeneratorLocale>
            size="small"
            value={locale}
            onChange={(v) => setLocale(v)}
            options={[
              { label: t.langZh, value: 'zh' },
              { label: t.langEn, value: 'en' }
            ]}
          />
        </div>
      </Layout.Header>
      <Layout.Content className="gen-content">
        <div className="gen-card">{children}</div>
      </Layout.Content>
    </Layout>
  )
}
