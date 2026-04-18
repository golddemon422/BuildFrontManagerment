import type { GeneratorSchema } from '../../../types/generatorSchema'
import type { TemplateGenerateResult } from '../../types'
import { normalizeSchema } from '../../../utils/normalizeSchema'
import { generateReactJsAntdProject } from './generateReactJsAntdProject'

export function generateReactJsAntdStub(schema: GeneratorSchema): TemplateGenerateResult {
  return generateReactJsAntdProject(normalizeSchema(schema))
}
