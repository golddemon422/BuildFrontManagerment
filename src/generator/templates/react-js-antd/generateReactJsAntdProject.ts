import type { GeneratorSchema } from '../../../types/generatorSchema'
import type { TemplateGenerateResult } from '../../types'
import { buildMockRowsByModule } from '../../mockFromSchema'
import { globalLayoutCss } from '../react-ts-antd/parts/globalLayoutCss'
import {
  getMenuIconJsxJs,
  menuIconsConfigJs,
  sidebarMenuCss
} from '../react-ts-antd/parts/menuIcons'
import { homeOverviewTemplateJs } from '../react-ts-antd/parts/homeOverviewTemplate'
import { themePresetsTemplateJs } from '../react-ts-antd/parts/themePresetsTemplate'
import { i18nRuntimeJs, localesEnJson, localesZhJson } from '../react-ts-antd/parts/i18nGenerated'
import {
  indexHtmlJs,
  jsconfigJson,
  packageJsonJs,
  readmeJs,
  viteConfigJs
} from './parts/jsConfigsPackage'
import {
  appJsx,
  mainJsx,
  mainLayoutJsx
} from './parts/jsEntryAppLayout'
import {
  crudFormDrawerJsx,
  pageComponentsIndexJs,
  pageContainerJsx,
  pageHeaderSectionJsx,
  searchPanelJsx,
  tablePanelJsx
} from './parts/jsAdminComponents'
import { homePageJsx } from './parts/jsHomePage'
import { moduleCrudPageJsx } from './parts/jsModuleCrudPage'
import { inferHomeSceneJs, schemaModulesJs } from './parts/jsUtilsThemeMenu'

export function generateReactJsAntdProject(schema: GeneratorSchema): TemplateGenerateResult {
  const files: Record<string, string> = {}
  const title = schema.projectName.trim() || '管理后台'

  files['package.json'] = packageJsonJs(schema)
  files['vite.config.js'] = viteConfigJs()
  files['jsconfig.json'] = jsconfigJson()
  files['index.html'] = indexHtmlJs(title)
  files['README.md'] = readmeJs(schema)

  files['src/main.jsx'] = mainJsx()
  files['src/App.jsx'] = appJsx()
  files['src/layout/MainLayout.jsx'] = mainLayoutJsx()
  files['src/layout/globalLayout.css'] = globalLayoutCss()
  files['src/layout/sidebarMenu.css'] = sidebarMenuCss()

  files['src/pages/Home.jsx'] = homePageJsx()
  files['src/pages/ModuleCrudPage.jsx'] = moduleCrudPageJsx()

  files['src/config/themePresets.js'] = themePresetsTemplateJs()
  files['src/config/homeOverview.js'] = homeOverviewTemplateJs()
  files['src/config/menuIcons.js'] = menuIconsConfigJs()

  files['src/i18n/strings.js'] = i18nRuntimeJs()
  files['src/locales/zh.json'] = localesZhJson()
  files['src/locales/en.json'] = localesEnJson()

  files['src/utils/inferHomeScene.js'] = inferHomeSceneJs()
  files['src/utils/schemaModules.js'] = schemaModulesJs()
  files['src/utils/getMenuIcon.jsx'] = getMenuIconJsxJs()

  files['src/components/page/PageContainer.jsx'] = pageContainerJsx()
  files['src/components/page/PageHeaderSection.jsx'] = pageHeaderSectionJsx()
  files['src/components/page/SearchPanel.jsx'] = searchPanelJsx()
  files['src/components/page/TablePanel.jsx'] = tablePanelJsx()
  files['src/components/page/CrudFormDrawer.jsx'] = crudFormDrawerJsx()
  files['src/components/page/index.js'] = pageComponentsIndexJs()

  files['src/generated/schema.json'] = JSON.stringify(schema, null, 2)
  files['src/generated/mockRows.json'] = JSON.stringify(buildMockRowsByModule(schema), null, 2)

  files['.gitignore'] = ['node_modules', 'dist', '.DS_Store', '*.local'].join('\n')

  return {
    files,
    meta: {
      stack: 'react-js-antd',
      completeness: 'full',
      note: '完整可运行：纯 JavaScript / JSX，无 TypeScript 与 @types 依赖。'
    }
  }
}
