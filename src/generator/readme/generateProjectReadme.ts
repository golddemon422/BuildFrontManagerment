import type {
  FrontendStackCode,
  GeneratorSchema,
  NavMode,
  ThemePresetId
} from '../../types/generatorSchema'
import { getFlatModules } from '../../utils/schemaGroups'
import { displayModuleNameForReadme } from './moduleReadmeNames'

function themeDescription(preset: ThemePresetId | undefined, zh: boolean): string {
  const p = preset ?? 'business_clean'
  if (zh) {
    if (p === 'dark_pro') return '深色专业'
    if (p === 'ecommerce_ops') return '电商运营'
    return '简洁商务'
  }
  if (p === 'dark_pro') return 'Dark Pro'
  if (p === 'ecommerce_ops') return 'E-commerce Operations'
  return 'Business Clean'
}

function navDescription(mode: NavMode | undefined, zh: boolean): string {
  const m = mode ?? 'double'
  if (zh) {
    if (m === 'single' || m === 'flat') return '一级侧栏平铺（所有菜单项同级展示）'
    if (m === 'mix') return '混合导航（分组标题 + 分组内菜单平铺）'
    return '二级分组导航（先选分组再选模块）'
  }
  if (m === 'single' || m === 'flat') return 'Single-level sidebar (flat menu items)'
  if (m === 'mix') return 'Mixed navigation (group headers with flat items within each group)'
  return 'Two-level navigation (expandable groups)'
}

function stackLine(stack: FrontendStackCode, zh: boolean): string {
  if (stack === 'react-ts-antd') {
    return zh ? 'React 18 + TypeScript + Vite + Ant Design 5 + React Router 6' : 'React 18, TypeScript, Vite, Ant Design 5, React Router 6'
  }
  if (stack === 'react-js-antd') {
    return zh ? 'React 18 + JavaScript + Vite + Ant Design 5 + React Router 6' : 'React 18, JavaScript, Vite, Ant Design 5, React Router 6'
  }
  if (stack === 'vue3-ts-element-plus') {
    return zh ? 'Vue 3 + TypeScript + Vite + Element Plus' : 'Vue 3, TypeScript, Vite, Element Plus'
  }
  return zh ? 'Vue 3 + JavaScript + Vite + Element Plus' : 'Vue 3, JavaScript, Vite, Element Plus'
}

function isVueStack(stack: FrontendStackCode): boolean {
  return stack === 'vue3-ts-element-plus' || stack === 'vue3-js-element-plus'
}

function devPort(stack: FrontendStackCode): number {
  if (stack === 'vue3-ts-element-plus') return 5174
  if (stack === 'vue3-js-element-plus') return 5175
  return 5173
}

function buildGeneratedModulesMarkdown(schema: GeneratorSchema, zh: boolean): string {
  const loc = schema.locale ?? 'zh'
  const lines: string[] = []
  if (!schema.groups.length) {
    lines.push(zh ? '- （暂无业务模块）' : '- (No business modules)')
    return lines.join('\n')
  }
  for (const g of schema.groups) {
    lines.push(`### ${g.name}`)
    for (const m of g.modules) {
      const name = displayModuleNameForReadme(m, loc)
      const suffix = m.builtIn ? (zh ? '（内置种子）' : ' (built-in seed)') : ''
      lines.push(`- ${name}${suffix}`)
    }
    lines.push('')
  }
  return lines.join('\n').trimEnd()
}

function projectStructureSection(stack: FrontendStackCode, zh: boolean): string {
  if (isVueStack(stack)) {
    if (zh) {
      return [
        '- `src/App.vue`：占位应用壳与侧栏（菜单来自 `schema.json`）',
        '- `src/generated/schema.json`：生成时写入的完整配置（分组、模块、主题、导航模式等）',
        '- `src/main.ts` / `src/main.js`：入口',
        '- `vite.config.ts` / `vite.config.js`：构建与开发服务器',
        '',
        '当前栈为 **可运行占位模板**，业务增删改查页面与字段级界面将随模板迭代补齐，与 React 完整脚手架能力对齐。',
        ''
      ].join('\n')
    }
    return [
      '- `src/App.vue` — placeholder shell and sidebar (menu driven by `schema.json`)',
      '- `src/generated/schema.json` — exported configuration (groups, modules, theme, navigation)',
      '- `src/main.ts` or `src/main.js` — entry point',
      '- `vite.config.ts` or `vite.config.js` — dev server and build',
      '',
      'This stack ships as a **runnable placeholder**; full field-level CRUD will be aligned with the React scaffold in future updates.',
      ''
    ].join('\n')
  }
  if (stack === 'react-ts-antd') {
    if (zh) {
      return [
        '- `src/main.tsx` — 应用入口',
        '- `src/App.tsx` — 路由与运行期壳',
        '- `src/layout/MainLayout.tsx`、`globalLayout.css`、`sidebarMenu.css` — 布局与侧栏（**navMode** 驱动菜单结构）',
        '- `src/pages/Home.tsx` — 控制台首页',
        '- `src/pages/ModuleCrudPage.tsx` — 通用业务模块页（列表/筛选/表单抽屉，由 schema 字段驱动）',
        '- `src/components/page/*` — 统一列表/筛选/抽屉等后台组件',
        '- `src/config/themePresets.ts` — 主题预设（与 **themePreset** 对应）',
        '- `src/config/homeOverview.ts`、`menuIcons.ts` — 首页摘要与菜单图标',
        '- `src/generated/schema.json` — 生成时的完整 schema',
        '- `src/generated/mockRows.json` — 按模块的本地示例数据',
        '- `src/i18n/strings.ts` + `src/locales/zh.json` / `en.json` — 文案与运行时语言',
        '- `src/types/generated-schema.ts`、`src/utils/schemaModules.ts` — 类型与分组工具',
        ''
      ].join('\n')
    }
    return [
      '- `src/main.tsx` — application bootstrap',
      '- `src/App.tsx` — router and runtime shell',
      '- `src/layout/MainLayout.tsx`, `globalLayout.css`, `sidebarMenu.css` — layout and sidebar (**navMode** drives structure)',
      '- `src/pages/Home.tsx` — dashboard home',
      '- `src/pages/ModuleCrudPage.tsx` — generic CRUD page driven by schema fields',
      '- `src/components/page/*` — shared admin UI (filters, table, drawer)',
        '- `src/config/themePresets.ts` — theme tokens (matches **themePreset**)',
      '- `src/config/homeOverview.ts`, `menuIcons.ts` — home widgets and menu icons',
      '- `src/generated/schema.json` — exported schema snapshot',
      '- `src/generated/mockRows.json` — local demo rows per module',
      '- `src/i18n/strings.ts` plus `src/locales/zh.json` / `en.json` — copy and runtime language',
      '- `src/types/generated-schema.ts`, `src/utils/schemaModules.ts` — typings and helpers',
      ''
    ].join('\n')
  }
  if (zh) {
    return [
      '- `src/main.jsx` — 应用入口',
      '- `src/App.jsx` — 路由与壳',
      '- `src/layout/MainLayout.jsx` — 布局与侧栏',
      '- `src/pages/Home.jsx`、`ModuleCrudPage.jsx` — 首页与通用业务模块页',
      '- `src/components/page/*` — 统一后台组件',
      '- `src/config/themePresets.js`、`homeOverview.js`、`menuIcons.js` — 主题、首页与图标',
      '- `src/i18n/strings.js` 与 `src/locales/*.json` — 国际化',
      '- `src/generated/schema.json`、`mockRows.json` — 配置与示例数据',
      '- `src/utils/schemaModules.js` 等 — 工具函数',
      ''
    ].join('\n')
  }
  return [
    '- `src/main.jsx` — entry',
    '- `src/App.jsx` — routing shell',
    '- `src/layout/MainLayout.jsx` — layout and sidebar',
    '- `src/pages/Home.jsx`, `ModuleCrudPage.jsx` — home and generic CRUD',
    '- `src/components/page/*` — shared admin building blocks',
    '- `src/config/themePresets.js`, `homeOverview.js`, `menuIcons.js` — theme, home, icons',
    '- `src/i18n/strings.js` and `src/locales/*.json` — i18n',
    '- `src/generated/schema.json`, `mockRows.json` — schema and mock data',
    '- `src/utils/schemaModules.js` — helpers',
    ''
  ].join('\n')
}

/**
 * 为「导出的后台项目」根目录生成 README.md（语言与 schema.locale 一致：zh / en）。
 */
export function generateProjectReadme(schema: GeneratorSchema): string {
  const zh = schema.locale !== 'en'
  const title = schema.projectName.trim() || (zh ? '管理后台' : 'Admin Console')
  const stack = schema.frontendStack
  const modCount = getFlatModules(schema).length
  const theme = themeDescription(schema.themePreset, zh)
  const nav = navDescription(schema.navMode, zh)
  const port = devPort(stack)
  const modulesMd = buildGeneratedModulesMarkdown(schema, zh)

  const typecheckBlock =
    stack === 'react-ts-antd'
      ? zh
        ? '\n# 可选：类型检查\nnpm run typecheck\n'
        : '\n# Optional: typecheck\nnpm run typecheck\n'
      : ''

  if (zh) {
    return [
      `# ${title}`,
      '',
      `基于 **${stackLine(stack, true)}** 的后台管理界面脚手架：模块化路由与菜单由 \`schema\` 驱动，可在此基础上快速扩展业务接口与权限。`,
      '',
      '## 功能特性',
      '',
      `- **技术栈**：${stackLine(stack, true)}`,
      '- **界面默认语言**：中文（可在运行时切换文案，见 `src/locales` 与 `i18n`）',
      `- **主题预设**：${theme}（见 \`src/generated/schema.json\` 中 \`themePreset\`）`,
      `- **侧栏导航**：${nav}（\`navMode\`：${String(schema.navMode ?? 'double')}）`,
      '- **模块化页面**：按分组与模块动态生成菜单与列表/表单页面骨架',
      '- **表格 / 筛选 / 表单抽屉**：统一组件模板，字段来自各模块 \`fields\` 配置',
      '- **浅色 / 深色**：主题预设与全局布局样式可继续扩展',
      '- **国际化**：已包含中/英文案文件与运行时切换能力（随默认语言打包侧栏与首页倾向）',
      '- **演示数据**：默认使用 \`mockRows.json\` 本地示例数据，无需后端即可预览流程',
      isVueStack(stack) ? '- **当前栈状态**：Vue 为可运行占位模板，字段级增删改查能力将随迭代与 React 版对齐' : '',
      '',
      '## 已生成模块',
      '',
      `当前共 **${modCount}** 个业务模块（含分组）：`,
      '',
      modulesMd,
      '',
      '## 快速开始',
      '',
      '```bash',
      'npm install',
      'npm run dev',
      'npm run build',
      '```',
      typecheckBlock,
      `开发服务器默认端口为 **${port}**（以终端输出为准）。`,
      '',
      '## 数据来源说明',
      '',
      '- 列表与表单当前读取 **`src/generated/mockRows.json`** 中的本地示例数据。',
      '- **`src/generated/schema.json`** 为导出时的完整配置快照（项目名、分组、模块字段开关、**themePreset**、**navMode**、**locale** 等）。',
      '- 接入真实业务时，请将列表与表单页中的数据读写替换为后端接口，并自行处理鉴权与错误处理。',
      '',
      '## 项目结构',
      '',
      projectStructureSection(stack, true),
      '## 二次开发指引',
      '',
      '- **后端接口**：在 `ModuleCrudPage` 等页面将数据请求替换为真实接口，可配合自建 `services/` 目录分层。',
      '- **权限控制**：当前为展示型骨架，可在路由与菜单渲染处增加角色/权限判断。',
      '- **国际化**：编辑 `src/locales/zh.json` 与 `src/locales/en.json`，或在 `i18n` 封装中扩展词条。',
      '- **主题与样式**：调整 `src/config/themePresets` 与 `src/layout/globalLayout.css` 等；可与 **themePreset** 联动。',
      '- **业务模块**：在 `schema.json` 中增删分组与模块及字段，或于生成器中重新导出以覆盖生成物。',
      '',
      '## 注意事项',
      '',
      '- 默认无真实登录与权限系统，生产环境需自行接入。',
      '- 复杂业务规则、校验与关联查询需在页面与服务层自行实现。',
      '- 重新生成 ZIP 会覆盖与模板同步的文件；对生成物的自定义修改请注意备份或迁移。',
      '',
      '---',
      '',
      '本项目由**后台管理系统生成器**自动生成，可作为业务系统的起始模板。',
      ''
    ]
      .filter(Boolean)
      .join('\n')
  }

  const uiLang = schema.locale === 'en' ? 'English' : 'Chinese'
  const vueNote = isVueStack(stack)
    ? 'This stack is a **runnable placeholder**; field-level CRUD will be aligned with the React scaffold over time.'
    : ''

  return [
    `# ${title}`,
    '',
    `A **${stackLine(stack, false)}** admin UI scaffold: routes and menus are driven by \`schema\`, so you can wire APIs, auth, and business rules on top without rebuilding the shell.`,
    '',
    '## Features',
    '',
    `- **Stack**: ${stackLine(stack, false)}`,
    `- **Default UI language**: ${uiLang} (runtime switch via \`src/locales\` and the i18n helper)`,
    `- **Theme preset**: ${theme} (see \`themePreset\` in \`src/generated/schema.json\`)`,
    `- **Navigation**: ${nav} (\`navMode\`: ${String(schema.navMode ?? 'double')})`,
    '- **Modular CRUD**: menu and generic pages are generated from grouped modules',
    '- **Table, filters, drawer form**: shared admin components, fields from each module configuration',
    '- **Light / dark**: extend presets and global layout CSS as needed',
    '- **Internationalization**: Chinese and English locale files included with runtime switching',
    '- **Demo data**: **mock JSON** in `mockRows.json` for local preview without a backend',
    vueNote,
    '',
    '## Generated modules',
    '',
    `**${modCount}** business module(s) across groups:`,
    '',
    modulesMd,
    '',
    '## Getting started',
    '',
    '```bash',
    'npm install',
    'npm run dev',
    'npm run build',
    '```',
    typecheckBlock,
    `Default dev port is **${port}** (see terminal output).`,
    '',
    '## Data source',
    '',
    '- Tables and forms read **local demo data** from `src/generated/mockRows.json`.',
    '- **`src/generated/schema.json`** is the exported snapshot (project name, groups, field flags, **themePreset**, **navMode**, **locale**, etc.).',
    '- Replace reads/writes with real APIs when integrating; add authentication and error handling for production.',
    '',
    '## Project structure',
    '',
    projectStructureSection(stack, false),
    '## Customization',
    '',
    '- **Backend APIs**: replace data access in `ModuleCrudPage` (and related pages) with REST/GraphQL calls; add a `services/` layer if useful.',
    '- **Access control**: no production RBAC yet — add guards on routes and menu rendering.',
    '- **Copy & locales**: edit `src/locales/zh.json` and `src/locales/en.json`, or extend the i18n helper.',
    '- **Theme & layout**: update `src/config/themePresets` and layout CSS; keep them aligned with **themePreset** in schema.',
    '- **New modules**: edit `schema.json` or re-run the generator and re-export the zip.',
    '',
    '## Notes',
    '',
    '- No real sign-in or permission model is bundled; integrate before production use.',
    '- Complex validation, workflows, and cross-entity logic belong in your own services and UI layer.',
    '- Re-exporting the project may overwrite template-managed files; keep a copy of local customizations.',
    '',
    '---',
    '',
    'This project is **generated by the admin system generator** and is intended as a starting template for business applications.',
    ''
  ]
    .filter(Boolean)
    .join('\n')
}
