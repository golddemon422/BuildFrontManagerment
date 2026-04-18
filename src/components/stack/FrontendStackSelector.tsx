import { Card, Radio } from 'antd'
import type { FrontendStackCode, GeneratorLocale } from '../../types/generatorSchema'
import { FRONTEND_STACKS } from '../../constants/generatorConstants'
import { getFrontendStackCardCopy } from '../../i18n/consoleMessages'

export function FrontendStackSelector(props: {
  value: FrontendStackCode
  onChange: (value: FrontendStackCode) => void
  locale?: GeneratorLocale
}) {
  const { value, onChange, locale } = props

  return (
    <Radio.Group
      onChange={(e) => onChange(e.target.value as FrontendStackCode)}
      value={value}
      className="gen-stack-radio-group"
    >
      <div className="gen-stack-grid">
        {FRONTEND_STACKS.map((code) => {
          const { title, description } = getFrontendStackCardCopy(locale, code)
          return (
            <Radio key={code} value={code} className="gen-stack-radio-card">
              <Card
                hoverable
                size="small"
                title={title}
                className="gen-stack-card"
                styles={{ header: { fontWeight: 600 } }}
              >
                {description}
              </Card>
            </Radio>
          )
        })}
      </div>
    </Radio.Group>
  )
}

