import { normalizeSchema } from '../utils/normalizeSchema'
import type { GeneratorSchema } from '../types/generatorSchema'
import type { TemplateGenerateResult } from './types'
import { getStackGenerator } from './templates/registry'

/**
 * 根据 schema 选择技术栈模板，生成完整「虚拟文件系统」。
 */
export function generateProjectFromSchema(schema: GeneratorSchema): TemplateGenerateResult {
  const normalized = normalizeSchema(schema)
  const gen = getStackGenerator(normalized.frontendStack)
  return gen(normalized)
}
