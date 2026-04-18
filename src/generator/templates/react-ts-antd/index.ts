import type { GeneratorSchema } from '../../../types/generatorSchema'
import type { TemplateGenerateResult } from '../../types'
import { buildMockRowsByModule } from '../../mockFromSchema'
import { appTsx, mainLayoutTsx } from './parts/AppAndLayout'
import { homePageTsx } from './parts/homePage'
import { themePresetsConfigTs } from './parts/themePresetsTemplate'
import { inferHomeSceneTs } from './parts/inferHomeSceneTemplate'
import { homeOverviewTemplateTs } from './parts/homeOverviewTemplate'
import { globalLayoutCss } from './parts/globalLayoutCss'
import {
  crudFormDrawerTsx,
  pageComponentsIndexTs,
  pageContainerTsx,
  pageHeaderSectionTsx,
  searchPanelTsx,
  tablePanelTsx
} from './parts/adminPageComponents'
import { tsconfigJson, tsconfigNodeJson, viteConfigTs, indexHtml } from './parts/configs'
import { generatedSchemaTypesTs } from './parts/generatedTypes'
import { mainTsx, viteEnvDts } from './parts/entryFiles'
import { moduleCrudPageTsx } from './parts/moduleCrudPage'
import { menuIconsConfigTs, getMenuIconTsx, sidebarMenuCss } from './parts/menuIcons'
import { schemaModulesUtilTs } from './parts/schemaModules'
import { packageJson } from './parts/packageJson'
import { readmeMd } from './parts/readme'
import { i18nRuntimeTs, localesEnJson, localesZhJson } from './parts/i18nGenerated'

export function generateReactTsAntdProject(schema: GeneratorSchema): TemplateGenerateResult {
  const files: Record<string, string> = {}

  files['package.json'] = packageJson(schema)
  files['vite.config.ts'] = viteConfigTs()
  files['tsconfig.json'] = tsconfigJson()
  files['tsconfig.node.json'] = tsconfigNodeJson()
  files['index.html'] = indexHtml(schema.projectName.trim() || '管理后台')
  files['README.md'] = readmeMd(schema)

  files['src/main.tsx'] = mainTsx()
  files['src/vite-env.d.ts'] = viteEnvDts()
  files['src/i18n/strings.ts'] = i18nRuntimeTs()
  files['src/locales/zh.json'] = localesZhJson()
  files['src/locales/en.json'] = localesEnJson()
  files['src/App.tsx'] = appTsx()
  files['src/layout/MainLayout.tsx'] = mainLayoutTsx()
  files['src/pages/Home.tsx'] = homePageTsx()
  files['src/config/themePresets.ts'] = themePresetsConfigTs()
  files['src/utils/inferHomeScene.ts'] = inferHomeSceneTs()
  files['src/config/homeOverview.ts'] = homeOverviewTemplateTs()
  files['src/layout/globalLayout.css'] = globalLayoutCss()
  files['src/components/page/PageContainer.tsx'] = pageContainerTsx()
  files['src/components/page/PageHeaderSection.tsx'] = pageHeaderSectionTsx()
  files['src/components/page/SearchPanel.tsx'] = searchPanelTsx()
  files['src/components/page/TablePanel.tsx'] = tablePanelTsx()
  files['src/components/page/CrudFormDrawer.tsx'] = crudFormDrawerTsx()
  files['src/components/page/index.ts'] = pageComponentsIndexTs()
  files['src/pages/ModuleCrudPage.tsx'] = moduleCrudPageTsx()

  files['src/types/generated-schema.ts'] = generatedSchemaTypesTs()
  files['src/utils/schemaModules.ts'] = schemaModulesUtilTs()
  files['src/config/menuIcons.ts'] = menuIconsConfigTs()
  files['src/utils/getMenuIcon.tsx'] = getMenuIconTsx()
  files['src/layout/sidebarMenu.css'] = sidebarMenuCss()

  files['src/generated/schema.json'] = JSON.stringify(schema, null, 2)
  files['src/generated/mockRows.json'] = JSON.stringify(buildMockRowsByModule(schema), null, 2)

  files['.gitignore'] = ['node_modules', 'dist', '.DS_Store', '*.local'].join('\n')

  return {
    files,
    meta: {
      stack: 'react-ts-antd',
      completeness: 'full',
      note: '完整可运行：侧栏、路由、列表/搜索/表单均由 schema 驱动。'
    }
  }
}
