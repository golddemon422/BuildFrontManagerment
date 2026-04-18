import { generateProjectReadme } from '../../../readme/generateProjectReadme'
import type { GeneratorSchema } from '../../../../types/generatorSchema'

export function readmeMd(schema: GeneratorSchema): string {
  return generateProjectReadme(schema)
}
