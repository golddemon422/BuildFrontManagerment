import type { FrontendStackCode, GeneratorSchema } from '../../types/generatorSchema'
import type { StackProjectGenerator, TemplateGenerateResult } from '../types'
import { generateReactTsAntdProject } from './react-ts-antd'
import { generateReactJsAntdStub } from './react-js-antd'
import { generateVue3TsElementStub } from './vue3-ts-element-plus'
import { generateVue3JsElementStub } from './vue3-js-element-plus'

const GENERATORS: Record<FrontendStackCode, StackProjectGenerator> = {
  'react-ts-antd': generateReactTsAntdProject,
  'react-js-antd': generateReactJsAntdStub,
  'vue3-ts-element-plus': generateVue3TsElementStub,
  'vue3-js-element-plus': generateVue3JsElementStub
}

export function getStackGenerator(stack: FrontendStackCode): StackProjectGenerator {
  return GENERATORS[stack]
}

export function listStackCompleteness(): Record<FrontendStackCode, TemplateGenerateResult['meta']['completeness']> {
  return {
    'react-ts-antd': 'full',
    'react-js-antd': 'full',
    'vue3-ts-element-plus': 'full',
    'vue3-js-element-plus': 'full'
  }
}

export function previewStubResult(stack: FrontendStackCode, schema: GeneratorSchema): string | undefined {
  const g = GENERATORS[stack]
  const r = g(schema)
  return r.meta.note
}
