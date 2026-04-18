import type { FrontendStackCode, GeneratorSchema } from '../types/generatorSchema'

/** 生成产物：相对项目根路径 -> 文件内容 */
export type GeneratedProjectFiles = Record<string, string>

export type TemplateGenerationMeta = {
  stack: FrontendStackCode
  /** full: 可运行管理后台骨架；partial/stub: 仅占位或说明 */
  completeness: 'full' | 'partial' | 'stub'
  /** 人类可读说明 */
  note?: string
}

export type TemplateGenerateResult = {
  files: GeneratedProjectFiles
  meta: TemplateGenerationMeta
}

export type StackProjectGenerator = (schema: GeneratorSchema) => TemplateGenerateResult
