import { Collapse, Space, Tag, Typography } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'
import { useMemo } from 'react'
import { canonicalGroupOrderIndex } from '../../config/businessGroupCatalog'
import { localizeBusinessGroupName } from '../../i18n/businessGroupsLocale'
import { getConsoleMessages, fillTemplate } from '../../i18n/consoleMessages'
import { getScenarioCategoryLabel } from '../../i18n/scenarioCategoryEn'
import { useGeneratorStore } from '../../store/useGeneratorStore'
import type { GeneratorLocale } from '../../types/generatorSchema'
import type { RecommendModulesResult, RecommendedCatalogModule } from '../../types/moduleRecommendation'
import type { GeneratorFieldSchema } from '../../types/generatorSchema'
import { ModuleSelectCard } from './ModuleSelectCard'

function topMatchedTerms(result: RecommendModulesResult, limit: number): string[] {
  const out: string[] = []
  const seen = new Set<string>()
  for (const h of result.matchedKeywords) {
    const k = h.term.trim()
    if (!k || seen.has(k)) continue
    seen.add(k)
    out.push(k)
    if (out.length >= limit) break
  }
  return out
}

function bucketRecommendedModules(
  mods: RecommendedCatalogModule[],
  locale: GeneratorLocale
): Array<{
  code: string
  name: string
  modules: RecommendedCatalogModule[]
}> {
  const map = new Map<string, { code: string; name: string; modules: RecommendedCatalogModule[] }>()
  for (const m of mods) {
    const code = m.suggestedGroupCode ?? 'misc'
    const name = m.suggestedGroupName ?? (locale === 'en' ? 'Other' : '其他')
    if (!map.has(code)) map.set(code, { code, name, modules: [] })
    map.get(code)!.modules.push(m)
  }
  return [...map.values()].sort((a, b) => {
    const oa = canonicalGroupOrderIndex(a.code)
    const ob = canonicalGroupOrderIndex(b.code)
    if (oa !== ob) return oa - ob
    return locale === 'en'
      ? a.name.localeCompare(b.name, 'en')
      : a.name.localeCompare(b.name, 'zh-CN')
  })
}

export function RecommendedModulesPanel(props: {
  recommendation: RecommendModulesResult
  projectName: string
  selectedCodes: Set<string>
  onToggleBuiltIn: (code: string) => void
  onAddCustomModuleWithFields: (
    name: string,
    code: string,
    fields: GeneratorFieldSchema[],
    groupCode?: string
  ) => boolean
  onRemoveModule: (code: string) => void
}) {
  const {
    recommendation,
    projectName,
    selectedCodes,
    onToggleBuiltIn,
    onAddCustomModuleWithFields,
    onRemoveModule
  } = props

  const loc = useGeneratorStore((s) => s.draft.locale ?? 'zh')
  const intl = getConsoleMessages(loc)
  const termsSep = loc === 'en' ? ', ' : '、'

  const terms = useMemo(() => topMatchedTerms(recommendation, 10), [recommendation])
  const buckets = useMemo(
    () => bucketRecommendedModules(recommendation.modules, loc),
    [recommendation.modules, loc]
  )

  const handleActivate = (mod: RecommendedCatalogModule) => {
    const selected = selectedCodes.has(mod.code)
    const isProductSeed = Boolean(mod.usesBuiltInSeed && mod.code === 'product')

    if (selected) {
      if (isProductSeed) onToggleBuiltIn('product')
      else onRemoveModule(mod.code)
      return
    }

    if (isProductSeed) {
      onToggleBuiltIn('product')
      return
    }

    onAddCustomModuleWithFields(mod.name, mod.code, mod.fields, mod.suggestedGroupCode)
  }

  return (
    <section
      className="gen-module-select-section gen-module-recommend-section"
      aria-labelledby="gen-module-recommend-heading"
    >
      <div className="gen-module-section-header gen-module-section-header--panel">
        <div className="gen-module-section-header-main">
          <Typography.Title id="gen-module-recommend-heading" level={4} className="gen-module-panel-title">
            <ThunderboltOutlined style={{ marginRight: 8 }} />
            {intl.recommendHeading}
          </Typography.Title>
          <Typography.Text type="secondary" className="gen-module-panel-subtitle">
            {fillTemplate(intl.recommendSubtitle, { count: recommendation.modules.length })}
          </Typography.Text>
          <Typography.Paragraph strong style={{ marginTop: 12, marginBottom: 8 }}>
            {recommendation.recognitionHint}
          </Typography.Paragraph>
          <Typography.Text type="secondary" style={{ display: 'block', marginBottom: 8 }}>
            {fillTemplate(intl.recommendProjectName, {
              name: projectName.trim() || intl.recommendProjectEmpty
            })}
          </Typography.Text>

          <Space wrap size={[8, 8]} style={{ marginBottom: 8 }}>
            {recommendation.isGenericFallback ? (
              <Tag color="default">{intl.recommendGenericTag}</Tag>
            ) : (
              recommendation.primaryScenarios.map((p) => (
                <Tag key={p.scenarioId} color="processing">
                  {getScenarioCategoryLabel(p.scenarioId, p.categoryLabel, loc)}
                </Tag>
              ))
            )}
          </Space>

          {!recommendation.isGenericFallback && terms.length > 0 ? (
            <Typography.Text type="secondary" style={{ fontSize: 12, display: 'block' }}>
              {fillTemplate(intl.recommendKeywords, { terms: terms.join(termsSep) })}
            </Typography.Text>
          ) : null}
        </div>
      </div>

      <Collapse
        bordered={false}
        defaultActiveKey={buckets.map((b) => b.code)}
        style={{ background: 'transparent' }}
        items={buckets.map((bucket) => ({
          key: bucket.code,
          label: (
            <Space>
              <Typography.Text strong>{localizeBusinessGroupName(bucket.code, bucket.name, loc)}</Typography.Text>
              <Typography.Text type="secondary">
                {fillTemplate(intl.recommendPerGroup, { n: bucket.modules.length })}
              </Typography.Text>
            </Space>
          ),
          children: (
            <div
              className="gen-module-grid gen-module-grid--selector"
              role="group"
              aria-label={fillTemplate(intl.recommendCandidates, {
                name: localizeBusinessGroupName(bucket.code, bucket.name, loc)
              })}
            >
              {bucket.modules.map((mod) => (
                <ModuleSelectCard
                  key={mod.code}
                  name={mod.name}
                  code={mod.code}
                  summary={
                    mod.usesBuiltInSeed && mod.code === 'product'
                      ? `${mod.summary}${intl.recommendBuiltInSeed}`
                      : mod.summary
                  }
                  isSelected={selectedCodes.has(mod.code)}
                  onToggle={() => handleActivate(mod)}
                />
              ))}
            </div>
          )
        }))}
      />
    </section>
  )
}
