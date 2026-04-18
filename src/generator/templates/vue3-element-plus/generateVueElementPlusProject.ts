import type { GeneratorSchema } from '../../../types/generatorSchema'
import type { TemplateGenerateResult } from '../../types'
import { buildMockRowsByModule } from '../../mockFromSchema'
import { generateProjectReadme } from '../../readme/generateProjectReadme'
import { normalizeSchema } from '../../../utils/normalizeSchema'
import { homeOverviewTemplateJs, homeOverviewTemplateTs } from '../react-ts-antd/parts/homeOverviewTemplate'
import { inferHomeSceneTs } from '../react-ts-antd/parts/inferHomeSceneTemplate'
import { localesEnJson, localesZhJson, i18nRuntimeTs } from '../react-ts-antd/parts/i18nGenerated'
import { menuIconsConfigTs } from '../react-ts-antd/parts/menuIcons'
import { schemaModulesUtilTs } from '../react-ts-antd/parts/schemaModules'
import { generatedSchemaTypesTs } from '../react-ts-antd/parts/generatedTypes'
import { i18nRuntimeJs } from '../react-ts-antd/parts/i18nGenerated'
import { menuIconsConfigJs } from '../react-ts-antd/parts/menuIcons'
import { inferHomeSceneJs, schemaModulesJs } from '../react-js-antd/parts/jsUtilsThemeMenu'
import { vueAntToEpIconJs, vueAntToEpIconTs } from './parts/vueAntToEpIcon'
import { vueDynamicMenuIconVue } from './parts/vueDynamicIcon'
import { vueGlobalLayoutCss } from './parts/vueGlobalLayoutCss'
import { vueMenuBuilderJs, vueMenuBuilderTs } from './parts/vueMenuBuilder'
import { vueHomeSfc } from './parts/vuePagesHome'
import { vueMainLayoutSfc } from './parts/vuePagesMainLayout'
import { vueModuleCrudSfc } from './parts/vuePagesModuleCrud'
import { vueThemeApplyJs, vueThemeApplyTs } from './parts/vueThemeApply'
import {
  vueIndexHtml,
  vueJsconfigJson,
  vuePackageJson,
  vueTsconfigJson,
  vueViteConfig
} from './parts/vueSharedConfigs'

function vueRouter(_isTs: boolean): string {
  const impHome = `import Home from '../pages/Home.vue'`
  const impCrud = `import ModuleCrudPage from '../pages/ModuleCrudPage.vue'`
  return `import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'
${impHome}
${impCrud}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: MainLayout,
      children: [
        { path: '', name: 'home', component: Home },
        { path: 'm/:moduleCode', name: 'module', component: ModuleCrudPage }
      ]
    }
  ]
})

export default router
`
}

function vueAppVue(): string {
  return `<template>
  <router-view />
</template>
`
}

function vueMainEntry(isTs: boolean): string {
  const ext = isTs ? 'ts' : 'js'
  const routerPath = `./router/index.${ext}`
  return `import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import App from './App.vue'
import router from '${routerPath}'
import { applyRootTheme } from './config/themeApply'
import './layout/globalLayout.css'

applyRootTheme()

const app = createApp(App)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
`
}

function viteEnvDts(): string {
  return `/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}
declare module '*.json' {
  const value: Record<string, unknown>
  export default value
}
`
}

/**
 * Vue3 + Element Plus 全功能后台模板（与 react-ts-antd 能力对齐）。
 */
export function generateVueElementPlusProject(schema: GeneratorSchema, lang: 'ts' | 'js'): TemplateGenerateResult {
  const s = normalizeSchema(schema)
  const isTs = lang === 'ts'
  const files: Record<string, string> = {}

  const { filename: viteName, content: viteBody } = vueViteConfig(isTs)

  files['package.json'] = vuePackageJson(s, isTs)
  files[viteName] = viteBody
  files['index.html'] = vueIndexHtml(s, isTs)
  files['README.md'] = generateProjectReadme(s)

  if (isTs) {
    files['tsconfig.json'] = vueTsconfigJson()
    files['src/vite-env.d.ts'] = viteEnvDts()
  } else {
    files['jsconfig.json'] = vueJsconfigJson()
  }

  files[`src/main.${isTs ? 'ts' : 'js'}`] = vueMainEntry(isTs)
  files['src/App.vue'] = vueAppVue()
  files[`src/router/index.${isTs ? 'ts' : 'js'}`] = vueRouter(isTs)

  files['src/layout/MainLayout.vue'] = vueMainLayoutSfc(isTs)
  files['src/pages/Home.vue'] = vueHomeSfc(isTs)
  files['src/pages/ModuleCrudPage.vue'] = vueModuleCrudSfc(isTs)
  files['src/components/DynamicMenuIcon.vue'] = vueDynamicMenuIconVue(isTs)

  files['src/layout/globalLayout.css'] = vueGlobalLayoutCss()
  files[`src/config/antToEpIcon.${isTs ? 'ts' : 'js'}`] = isTs ? vueAntToEpIconTs() : vueAntToEpIconJs()
  files[`src/config/menuIcons.${isTs ? 'ts' : 'js'}`] = isTs ? menuIconsConfigTs() : menuIconsConfigJs()
  files[`src/config/themeApply.${isTs ? 'ts' : 'js'}`] = isTs ? vueThemeApplyTs() : vueThemeApplyJs()
  files[`src/config/homeOverview.${isTs ? 'ts' : 'js'}`] = isTs ? homeOverviewTemplateTs() : homeOverviewTemplateJs()

  files[`src/utils/adminMenu.${isTs ? 'ts' : 'js'}`] = isTs ? vueMenuBuilderTs() : vueMenuBuilderJs()
  files[`src/utils/schemaModules.${isTs ? 'ts' : 'js'}`] = isTs ? schemaModulesUtilTs() : schemaModulesJs()
  files[`src/utils/inferHomeScene.${isTs ? 'ts' : 'js'}`] = isTs ? inferHomeSceneTs() : inferHomeSceneJs()

  if (isTs) {
    files['src/i18n/strings.ts'] = i18nRuntimeTs()
  } else {
    files['src/i18n/strings.js'] = i18nRuntimeJs()
  }

  files['src/locales/zh.json'] = localesZhJson()
  files['src/locales/en.json'] = localesEnJson()

  if (isTs) {
    files['src/types/generated-schema.ts'] = generatedSchemaTypesTs()
  }

  files['src/generated/schema.json'] = JSON.stringify(s, null, 2)
  files['src/generated/mockRows.json'] = JSON.stringify(buildMockRowsByModule(s), null, 2)

  files['.gitignore'] = ['node_modules', 'dist', '.DS_Store', '*.local'].join('\n')

  return {
    files,
    meta: {
      stack: isTs ? 'vue3-ts-element-plus' : 'vue3-js-element-plus',
      completeness: 'full',
      note: 'Vue3 Element Plus：侧栏导航、首页、CRUD、主题与 i18n 与 React 模板对齐。'
    }
  }
}
