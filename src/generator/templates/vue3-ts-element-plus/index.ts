import type { GeneratorSchema } from '../../../types/generatorSchema'
import type { TemplateGenerateResult } from '../../types'
import { generateVueElementPlusProject } from '../vue3-element-plus/generateVueElementPlusProject'

export function generateVue3TsElementStub(schema: GeneratorSchema): TemplateGenerateResult {
  return generateVueElementPlusProject(schema, 'ts')
}
