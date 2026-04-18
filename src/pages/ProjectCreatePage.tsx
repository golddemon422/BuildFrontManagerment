import { Card, Input, Radio, Select, Space, Typography, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { FrontendStackSelector } from '../components/stack/FrontendStackSelector'
import { useGeneratorStore } from '../store/useGeneratorStore'
import { WizardFooter } from '../components/layout/WizardFooter'
import type { NavMode, ThemePresetId } from '../types/generatorSchema'
import { getConsoleMessages } from '../i18n/consoleMessages'

const THEME_PRESET_OPTIONS_ZH: Array<{ value: ThemePresetId; label: string }> = [
  { value: 'business_clean', label: '简洁商务风（默认）' },
  { value: 'dark_pro', label: '深色专业风' },
  { value: 'ecommerce_ops', label: '电商运营风' }
]

const THEME_PRESET_OPTIONS_EN: Array<{ value: ThemePresetId; label: string }> = [
  { value: 'business_clean', label: 'Business clean (default)' },
  { value: 'dark_pro', label: 'Dark pro' },
  { value: 'ecommerce_ops', label: 'E-commerce ops' }
]

export function ProjectCreatePage() {
  const navigate = useNavigate()
  const {
    draft,
    setProjectName,
    setFrontendStack,
    setThemePreset,
    setNavMode,
    setThemeTokens
  } = useGeneratorStore()
  const t = getConsoleMessages(draft.locale ?? 'zh')
  const themeOptions = (draft.locale ?? 'zh') === 'en' ? THEME_PRESET_OPTIONS_EN : THEME_PRESET_OPTIONS_ZH

  const canNext = draft.projectName.trim().length > 0

  const tokens = draft.themeTokens ?? {}

  /** 旧值 flat/grouped 映射为单选展示 */
  const navRadioValue: 'single' | 'double' | 'mix' = (() => {
    const m = draft.navMode ?? 'double'
    if (m === 'flat' || m === 'single') return 'single'
    if (m === 'mix') return 'mix'
    return 'double'
  })()

  const setNavFromRadio = (v: 'single' | 'double' | 'mix') => {
    const map: Record<'single' | 'double' | 'mix', NavMode> = {
      single: 'single',
      double: 'double',
      mix: 'mix'
    }
    setNavMode(map[v])
  }

  return (
    <div>
      <Typography.Title level={2} style={{ marginBottom: 8 }}>
        {t.createProject}
      </Typography.Title>
      <Typography.Text type="secondary">{t.createProjectHint}</Typography.Text>

      <div style={{ height: 16 }} />

      <Card size="small" title={t.projectName}>
        <Input
          placeholder={t.projectNamePlaceholder}
          value={draft.projectName}
          onChange={(e) => setProjectName(e.target.value)}
          style={{ maxWidth: 520 }}
        />
      </Card>

      <div style={{ height: 16 }} />

      <Card size="small" title={t.frontendStack}>
        <FrontendStackSelector
          value={draft.frontendStack}
          onChange={setFrontendStack}
          locale={draft.locale}
        />
      </Card>

      <div style={{ height: 16 }} />

      <Card size="small" title={t.navMode}>
        <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
          {t.navModeHint}
        </Typography.Paragraph>
        <Radio.Group value={navRadioValue} onChange={(e) => setNavFromRadio(e.target.value)}>
          <Space orientation="vertical">
            <Radio value="single">{t.navModeSingle}</Radio>
            <Radio value="double">{t.navModeDouble}</Radio>
            <Radio value="mix">{t.navModeMix}</Radio>
          </Space>
        </Radio.Group>
      </Card>

      <div style={{ height: 16 }} />

      <Card size="small" title={t.exportLocale}>
        <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
          {t.exportLocaleHint}
        </Typography.Paragraph>
        <Typography.Text type="secondary">
          {(draft.locale ?? 'zh') === 'en' ? 'English' : '中文'}（{t.langZh} / {t.langEn}）
        </Typography.Text>
      </Card>

      <div style={{ height: 16 }} />

      <Card size="small" title={t.themePreset}>
        <Typography.Paragraph type="secondary" style={{ marginTop: 0 }}>
          {t.themePresetHint}
        </Typography.Paragraph>
        <Select
          style={{ minWidth: 280 }}
          value={draft.themePreset ?? 'business_clean'}
          options={themeOptions}
          onChange={(v) => setThemePreset(v as ThemePresetId)}
        />

        <div style={{ height: 16 }} />
        <Typography.Text strong>{t.themeTokens}</Typography.Text>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 8 }}>
          {t.themeTokensHint}
        </Typography.Paragraph>
        <Space wrap size={[16, 12]}>
          <Space.Compact style={{ width: 220 }}>
            <Input readOnly tabIndex={-1} value={t.themePrimary} style={{ width: 72, textAlign: 'center' }} />
            <Input
              style={{ flex: 1, minWidth: 0 }}
              placeholder={t.phThemePrimary}
              value={tokens.primaryColor ?? ''}
              onChange={(e) =>
                setThemeTokens({
                  ...tokens,
                  primaryColor: e.target.value.trim() || undefined
                })
              }
            />
          </Space.Compact>
          <Space.Compact style={{ width: 220 }}>
            <Input readOnly tabIndex={-1} value={t.themeBg} style={{ width: 72, textAlign: 'center' }} />
            <Input
              style={{ flex: 1, minWidth: 0 }}
              placeholder={t.phThemeBg}
              value={tokens.backgroundColor ?? ''}
              onChange={(e) =>
                setThemeTokens({
                  ...tokens,
                  backgroundColor: e.target.value.trim() || undefined
                })
              }
            />
          </Space.Compact>
          <Space.Compact style={{ width: 220 }}>
            <Input readOnly tabIndex={-1} value={t.themeCard} style={{ width: 72, textAlign: 'center' }} />
            <Input
              style={{ flex: 1, minWidth: 0 }}
              placeholder={t.phThemeCard}
              value={tokens.cardColor ?? ''}
              onChange={(e) =>
                setThemeTokens({
                  ...tokens,
                  cardColor: e.target.value.trim() || undefined
                })
              }
            />
          </Space.Compact>
          <Space.Compact style={{ width: 260 }}>
            <Input readOnly tabIndex={-1} value={t.themeText} style={{ width: 80, textAlign: 'center' }} />
            <Input
              style={{ flex: 1, minWidth: 0 }}
              placeholder={t.phThemeText}
              value={tokens.textColor ?? ''}
              onChange={(e) =>
                setThemeTokens({
                  ...tokens,
                  textColor: e.target.value.trim() || undefined
                })
              }
            />
          </Space.Compact>
        </Space>
      </Card>

      <div style={{ height: 24 }} />

      <WizardFooter
        onNext={() => {
          if (!canNext) {
            message.error(t.projectNameRequired)
            return
          }
          navigate('/modules')
        }}
        nextDisabled={!canNext}
      />
    </div>
  )
}
