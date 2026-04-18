import type { FrontendStackCode, GeneratorFieldType, GeneratorLocale } from '../types/generatorSchema'

/** 模板占位：`fillTemplate('你好 {{name}}', { name: 'A' })` */
export function fillTemplate(template: string, vars: Record<string, string | number>): string {
  let s = template
  for (const [k, v] of Object.entries(vars)) {
    s = s.split(`{{${k}}}`).join(String(v))
  }
  return s
}

export const CONSOLE_MESSAGES: Record<
  GeneratorLocale,
  {
    appTitle: string
    createProject: string
    createProjectHint: string
    projectName: string
    projectNamePlaceholder: string
    projectNameRequired: string
    frontendStack: string
    themePreset: string
    themePresetHint: string
    navMode: string
    navModeSingle: string
    navModeDouble: string
    navModeMix: string
    navModeHint: string
    exportLocale: string
    exportLocaleHint: string
    langZh: string
    langEn: string
    themeTokens: string
    themePrimary: string
    themeBg: string
    themeCard: string
    themeText: string
    themeTokensHint: string
    phThemePrimary: string
    phThemeBg: string
    phThemeCard: string
    phThemeText: string
    stepCreate: string
    stepModules: string
    stepFields: string
    stepResult: string
    stackReactTsAntdTitle: string
    stackReactTsAntdDesc: string
    stackReactJsAntdTitle: string
    stackReactJsAntdDesc: string
    stackVue3TsTitle: string
    stackVue3TsDesc: string
    stackVue3JsTitle: string
    stackVue3JsDesc: string
    wizardBack: string
    wizardNext: string
    moduleConfigTitle: string
    moduleConfigLead: string
    moduleAbilityPanel: string
    moduleSelectedCount: string
    moduleGroupsSuffix: string
    moduleErrCustomName: string
    moduleErrCustomCode: string
    moduleErrDupCode: string
    corePanelTitle: string
    corePanelSubtitle: string
    coreAriaLabel: string
    gridSelectedTag: string
    recommendHeading: string
    recommendSubtitle: string
    recommendProjectName: string
    recommendProjectEmpty: string
    recommendGenericTag: string
    recommendKeywords: string
    recommendBuiltInSeed: string
    recommendPerGroup: string
    recommendCandidates: string
    customModuleHeading: string
    phCustomModuleName: string
    phCustomModuleCode: string
    groupSelectAria: string
    btnAdd: string
    customHint: string
    noCustomModules: string
    joinedTag: string
    joinedCustomHint: string
    btnDelete: string
    btnRemove: string
    selectedByGroupTitle: string
    pickModuleFirst: string
    modulesInGroup: string
    typeBuiltin: string
    typeCustom: string
    nFields: string
    modulePickerAriaSelected: string
    modulePickerAriaUnselected: string
    cardBadgeSelected: string
    cardCornerJoin: string
    cardCodeLabel: string
    cardHintIn: string
    cardHintOut: string
    cardStateBar: string
    cardInviteBar: string
    fieldConfigTitle: string
    fieldConfigLead: string
    fieldConfigCardTitle: string
    fieldConfigActiveModule: string
    fieldEmptyTitle: string
    fieldEmptyLead: string
    fieldNextPickModules: string
    fieldDeleted: string
    nextToResult: string
    fieldSectionConfigured: string
    fieldNoFields: string
    phFieldLabel: string
    phFieldKey: string
    fieldUsageTitle: string
    fieldUsageDesc: string
    fieldBtnDelete: string
    fieldManualSection: string
    fieldBtnAdd: string
    fieldErrLabel: string
    fieldErrKey: string
    fieldErrType: string
    fieldErrDupKey: string
    ftString: string
    ftStringHint: string
    ftNumber: string
    ftNumberHint: string
    ftBool: string
    ftBoolHint: string
    ftEnum: string
    ftEnumHint: string
    ftDate: string
    ftDateHint: string
    fvTable: string
    fvTableDesc: string
    fvForm: string
    fvFormDesc: string
    fvSearch: string
    fvSearchDesc: string
    fvShortTable: string
    fvShortForm: string
    fvShortSearch: string
    recFieldTitleHas: string
    recFieldTitleEmpty: string
    recFieldLead: string
    recFieldAlertHasTitle: string
    recFieldAlertHasDesc: string
    recFieldAlertEmptyTitle: string
    recFieldAlertEmptyDesc: string
    recFieldSource: string
    recFieldImportAll: string
    recFieldAllImported: string
    recFieldImportedN: string
    recFieldNoneLeft: string
    recFieldInternalKey: string
    recFieldTypePrefix: string
    recFieldAdded: string
    recFieldBtnAdd: string
    resultTitle: string
    resultLead: string
    resultBackEdit: string
    resultRefresh: string
    deliveryCardTitle: string
    deliveryAlertTitle: string
    deliveryAlertDesc: string
    dlProject: string
    dlStack: string
    dlStackTagPrefix: string
    dlTemplateFull: string
    dlTemplateStub: string
    dlTemplatePartial: string
    dlGroups: string
    dlModules: string
    dlFields: string
    unnamed: string
    btnZip: string
    zipping: string
    warnNoModule: string
    zipOk: string
    zipFail: string
    lastDownload: string
    fileName: string
    fileCount: string
    genMarker: string
    deliveryNoteReactTs: string
    deliveryNoteReactJs: string
    deliveryNoteVueTs: string
    deliveryNoteVueJs: string
    unzipHint: string
    pathPreviewTitle: string
    pathVite: string
    pathMainReactTs: string
    pathMainReactJs: string
    pathMainVueTs: string
    pathMainVueJs: string
    pathMainDefault: string
    schemaPreviewTitle: string
    schemaCopy: string
    schemaCopied: string
    schemaSavedTitle: string
    schemaSavedDesc: string
    schemaLead: string
  }
> = {
  zh: {
    appTitle: '管理系统生成器控制台',
    createProject: '创建项目',
    createProjectHint: '先填写项目名称与前端技术栈，再配置导航与主题。',
    projectName: '项目名称',
    projectNamePlaceholder: '例如：订单管理系统',
    projectNameRequired: '项目名称不能为空',
    frontendStack: '前端技术栈选择',
    themePreset: '导出后台主题预设',
    themePresetHint:
      '将写入 schema 的 themePreset 字段；React + Ant Design 工程会应用；可选填主题变量覆盖。',
    navMode: '导航模式',
    navModeSingle: '一级导航（模块平铺）',
    navModeDouble: '二级导航（按业务分组，可折叠）',
    navModeMix: '混合导航（分组标题 + 模块恒展示）',
    navModeHint: '写入 schema.navMode：单级平铺、双级折叠分组，或分组下列表（无折叠子菜单）。',
    exportLocale: '导出项目语言',
    exportLocaleHint: '与控制台语言同步；生成工程内的 zh/en 文案默认值。',
    langZh: '中文',
    langEn: 'English',
    themeTokens: '主题变量（可选）',
    themePrimary: '主色',
    themeBg: '页面背景',
    themeCard: '卡片背景',
    themeText: '主文字色',
    themeTokensHint: '十六进制颜色，留空则仅使用以上主题预设。',
    phThemePrimary: '#1677ff',
    phThemeBg: '#f0f2f5',
    phThemeCard: '#ffffff',
    phThemeText: 'rgba(0,0,0,0.88)',
    stepCreate: '项目创建',
    stepModules: '模块配置',
    stepFields: '字段配置',
    stepResult: '生成结果',
    stackReactTsAntdTitle: 'React + TypeScript + Ant Design',
    stackReactTsAntdDesc: '适合快速搭建可视化配置台与生成后端管理系统骨架。',
    stackReactJsAntdTitle: 'React + JavaScript + Ant Design',
    stackReactJsAntdDesc: '适合偏轻量、无需 TypeScript 的项目。',
    stackVue3TsTitle: 'Vue3 + TypeScript + Element Plus',
    stackVue3TsDesc: '面向偏好 Vue 技术栈的团队。',
    stackVue3JsTitle: 'Vue3 + JavaScript + Element Plus',
    stackVue3JsDesc: '适合偏轻量、无需 TypeScript 的项目。',
    wizardBack: '上一步',
    wizardNext: '下一步',
    moduleConfigTitle: '模块配置',
    moduleConfigLead:
      '拼装将要生成的后台能力模块：先通过业务分组理解结构，再在卡片上点按切换选中（无需点小框）。',
    moduleAbilityPanel: '能力拼装面板',
    moduleSelectedCount: '共已选 {{n}} 个模块',
    moduleGroupsSuffix: ' · {{n}} 个业务分组',
    moduleErrCustomName: '请填写自定义模块名称',
    moduleErrCustomCode: '请填写自定义模块 code',
    moduleErrDupCode: '该 code 已存在，请换一个',
    corePanelTitle: '通用基础能力',
    corePanelSubtitle: '用户与角色是多数后台的通用底座，建议按需勾选。',
    coreAriaLabel: '通用基础能力模块，整张卡片可点按切换选中',
    gridSelectedTag: '已选 {{cur}}/{{total}}',
    recommendHeading: '智能推荐业务模块',
    recommendSubtitle:
      '根据项目名称，为你推荐以下业务模块（约 {{count}} 个候选），并按规范业务分组折叠展示。整卡点按即可加入能力包。',
    recommendProjectName: '当前项目名：「{{name}}」',
    recommendProjectEmpty: '（未填写）',
    recommendGenericTag: '通用业务模块推荐',
    recommendKeywords: '命中关键词（节选）：{{terms}}',
    recommendBuiltInSeed: '（内置种子）',
    recommendPerGroup: '{{n}} 个候选',
    recommendCandidates: '{{name}}下的推荐模块',
    customModuleHeading: '自定义模块',
    phCustomModuleName: '模块名称，例如：订单管理',
    phCustomModuleCode: '模块标识 code，例如：order',
    groupSelectAria: '所属业务分组',
    btnAdd: '新增',
    customHint: '未指定分组时默认进入「其他」；也可在新增前选择规范业务分组（商品中心、订单中心等）。',
    noCustomModules: '暂无自定义模块',
    joinedTag: '已加入',
    joinedCustomHint: '已加入，字段可在下一步配置',
    btnDelete: '删除',
    btnRemove: '移除',
    selectedByGroupTitle: '已选模块（按业务分组）',
    pickModuleFirst: '尚未选择模块；可在上方基础能力、智能推荐或自定义区添加。',
    modulesInGroup: '{{n}} 个模块',
    typeBuiltin: '内置种子模块',
    typeCustom: '自定义模块',
    nFields: '{{n}} 个字段',
    modulePickerAriaSelected: '已选中，点按可取消',
    modulePickerAriaUnselected: '未选中，点按整块卡片加入拼装',
    cardBadgeSelected: '已选中',
    cardCornerJoin: '点按加入',
    cardCodeLabel: '模块标识',
    cardHintIn: '已纳入本次生成能力包',
    cardHintOut: '尚未纳入本次生成',
    cardStateBar: '已选中 · 将参与本次生成拼装',
    cardInviteBar: '点按整块卡片加入能力拼装',
    fieldConfigTitle: '字段配置',
    fieldConfigLead: '为每个已选模块配置字段属性。点击标签可在模块之间切换配置。',
    fieldConfigCardTitle: '模块字段配置',
    fieldConfigActiveModule: '当前模块：{{name}}',
    fieldEmptyTitle: '字段配置',
    fieldEmptyLead: '请先在「模块配置」页选择至少一个模块。',
    fieldNextPickModules: '去选择模块',
    fieldDeleted: '字段已删除',
    nextToResult: '生成结果',
    fieldSectionConfigured: '当前已配置字段',
    fieldNoFields: '暂无字段。',
    phFieldLabel: '显示名称',
    phFieldKey: '字段标识（英文）',
    fieldUsageTitle: '用途设置',
    fieldUsageDesc:
      '用业务语言控制这个字段在「列表 / 表单 / 搜索」里是否出现；无需理解数据库或接口细节。',
    fieldBtnDelete: '删除',
    fieldManualSection: '手动添加字段',
    fieldBtnAdd: '添加字段',
    fieldErrLabel: '请填写显示名称',
    fieldErrKey: '请填写字段标识',
    fieldErrType: '请选择字段类型',
    fieldErrDupKey: '该字段标识已存在',
    ftString: '短文本',
    ftStringHint: '适合名称、编号、说明等常用一行文字（系统内部记为 string，无需理解）。',
    ftNumber: '数字（整数或小数）',
    ftNumberHint: '适合数量、金额、评分等可比较大小的数字；整数与小数都选此项即可。',
    ftBool: '是否',
    ftBoolHint: '只有两个状态，例如启用/停用、是/否。',
    ftEnum: '固定选项',
    ftEnumHint: '从预先定好的几项里选择，例如状态：待处理/进行中/已完成。',
    ftDate: '日期或时间',
    ftDateHint: '记录某个时间点（如创建时间）；若需要「日期+时刻」也可先用此项。',
    fvTable: '列表展示',
    fvTableDesc: '是否在数据列表（表格）中显示这一列，方便一眼浏览记录。',
    fvForm: '表单录入',
    fvFormDesc: '新增或编辑一条记录时，是否需要填写或修改这个字段。',
    fvSearch: '支持搜索',
    fvSearchDesc: '是否允许按这个字段去查找、筛选数据（类似按姓名、编号检索）。',
    fvShortTable: '列表展示',
    fvShortForm: '表单录入',
    fvShortSearch: '支持搜索',
    recFieldTitleHas: '继续补充推荐字段',
    recFieldTitleEmpty: '根据当前模块，为你推荐以下常用字段',
    recFieldLead: '你可以一键导入未添加的项，也可以按需单独添加。推荐仅作起点，可随时在下方修改或删除。',
    recFieldAlertHasTitle: '已存在字段不会自动覆盖',
    recFieldAlertHasDesc: '一键导入只会追加「尚未添加」的推荐字段；已配置的字段保持原样。',
    recFieldAlertEmptyTitle: '当前模块还没有字段',
    recFieldAlertEmptyDesc: '建议先从推荐里勾选常用项，再按需在下方微调；也可以跳过推荐，完全手动添加。',
    recFieldSource: '推荐来源：',
    recFieldImportAll: '一键导入推荐（{{n}}）',
    recFieldAllImported: '推荐字段已全部在列表中',
    recFieldImportedN: '已导入 {{n}} 个字段',
    recFieldNoneLeft: '当前推荐中的字段均已添加，或暂无新的可导入项。',
    recFieldInternalKey: '内部标识：{{key}}（生成代码时会用到，一般用英文）',
    recFieldTypePrefix: '类型：',
    recFieldAdded: '已添加「{{label}}」',
    recFieldBtnAdd: '添加该字段',
    resultTitle: '生成结果',
    resultLead: '在此汇总配置、预览 schema，并一键生成可运行的前端工程压缩包。',
    resultBackEdit: '返回修改',
    resultRefresh: '刷新 schema 快照',
    deliveryCardTitle: '生成前端项目（ZIP）',
    deliveryAlertTitle: '交付说明',
    deliveryAlertDesc:
      '将根据当前 schema 在浏览器内打包完整 Vite 前端工程（含分组侧栏菜单、路由、列表/搜索/表单骨架与 mock）。不包含真实后端。',
    dlProject: '项目名称',
    dlStack: '技术栈',
    dlStackTagPrefix: '模板完成度：',
    dlTemplateFull: '完整可运行',
    dlTemplateStub: '占位/部分',
    dlTemplatePartial: '部分',
    dlGroups: '业务分组数',
    dlModules: '模块数量',
    dlFields: '字段总数',
    unnamed: '（未命名）',
    btnZip: '生成并下载 ZIP',
    zipping: '正在打包…',
    warnNoModule: '请至少选择一个模块后再生成项目',
    zipOk: '项目压缩包已生成并开始下载',
    zipFail: '生成失败，请查看控制台',
    lastDownload: '最近一次下载',
    fileName: '文件名：',
    fileCount: '包含文件数：',
    genMarker: '生成器标记：',
    deliveryNoteReactTs: '完整可运行：侧栏、路由、列表/搜索/表单均由 schema 驱动。',
    deliveryNoteReactJs: '完整可运行：纯 JavaScript / JSX，无 TypeScript 与 @types 依赖。',
    deliveryNoteVueTs: '可运行 Vue3+Element Plus 占位；菜单来自 schema，CRUD 页与字段级 UI 待补齐。',
    deliveryNoteVueJs: '可运行 Vue3（JS）+ Element Plus 占位；菜单与 TS 版同构。',
    unzipHint: '解压后执行：',
    pathPreviewTitle: '生成包内主要路径（示例）',
    pathVite: 'vite.config.ts / vite.config.js',
    pathMainReactTs: 'src/layout / src/pages（React + TypeScript + Ant Design · 完整生成链路）',
    pathMainReactJs: 'src/layout / src/pages（React + JavaScript + Ant Design · 纯 JSX 可运行）',
    pathMainVueTs: 'src/App.vue / src/main.ts（Vue3 + TypeScript + Element Plus 占位）',
    pathMainVueJs: 'src/App.vue / src/main.js（Vue3 + JavaScript + Element Plus 占位）',
    pathMainDefault: 'src/（按所选技术栈生成）',
    schemaPreviewTitle: 'Schema JSON 预览',
    schemaCopy: '复制',
    schemaCopied: '已复制',
    schemaSavedTitle: '已保存 schema 快照',
    schemaSavedDesc: '上方「生成前端项目」将以此快照为准；也可返回修改后重新生成。',
    schemaLead: '以下为当前向导中的配置 JSON，便于核对或复制。'
  },
  en: {
    appTitle: 'Admin Console Generator',
    createProject: 'Create project',
    createProjectHint: 'Set the project name and stack, then configure navigation and theme.',
    projectName: 'Project name',
    projectNamePlaceholder: 'e.g. Order Management',
    projectNameRequired: 'Project name is required',
    frontendStack: 'Frontend stack',
    themePreset: 'Theme preset (export)',
    themePresetHint:
      'Written to schema.themePreset; applied in React + Ant Design exports; optional token overrides below.',
    navMode: 'Navigation mode',
    navModeSingle: 'Single-level (flat modules)',
    navModeDouble: 'Two-level (grouped, collapsible submenus)',
    navModeMix: 'Mixed (group labels + flat items under each group)',
    navModeHint: 'Stored as schema.navMode: flat, grouped submenus, or grouped sections without collapsible nesting.',
    exportLocale: 'Exported UI language',
    exportLocaleHint: 'Synced with console language; default locale for generated zh/en bundles.',
    langZh: '中文',
    langEn: 'English',
    themeTokens: 'Theme tokens (optional)',
    themePrimary: 'Primary',
    themeBg: 'Page background',
    themeCard: 'Card surface',
    themeText: 'Primary text',
    themeTokensHint: 'Hex colors; leave empty to use only the preset above.',
    phThemePrimary: '#1677ff',
    phThemeBg: '#f0f2f5',
    phThemeCard: '#ffffff',
    phThemeText: 'rgba(0,0,0,0.88)',
    stepCreate: 'Project',
    stepModules: 'Modules',
    stepFields: 'Fields',
    stepResult: 'Export',
    stackReactTsAntdTitle: 'React + TypeScript + Ant Design',
    stackReactTsAntdDesc:
      'Best for admin shells driven by schema and a visual console—fast iteration with strong typing.',
    stackReactJsAntdTitle: 'React + JavaScript + Ant Design',
    stackReactJsAntdDesc: 'Lightweight React stack when you want to skip TypeScript.',
    stackVue3TsTitle: 'Vue3 + TypeScript + Element Plus',
    stackVue3TsDesc: 'For teams that prefer the Vue ecosystem with full TypeScript support.',
    stackVue3JsTitle: 'Vue3 + JavaScript + Element Plus',
    stackVue3JsDesc: 'Vue + Element Plus without TypeScript—minimal tooling overhead.',
    wizardBack: 'Back',
    wizardNext: 'Next',
    moduleConfigTitle: 'Modules',
    moduleConfigLead:
      'Pick the modules to generate: use business groups for structure, then click cards to select (no tiny checkbox).',
    moduleAbilityPanel: 'Capability mix',
    moduleSelectedCount: '{{n}} module(s) selected',
    moduleGroupsSuffix: ' · {{n}} business group(s)',
    moduleErrCustomName: 'Enter a custom module name',
    moduleErrCustomCode: 'Enter a module code',
    moduleErrDupCode: 'This code already exists',
    corePanelTitle: 'Core capabilities',
    corePanelSubtitle: 'User & role are common foundations—enable as needed.',
    coreAriaLabel: 'Core modules; each card toggles selection',
    gridSelectedTag: '{{cur}}/{{total}} selected',
    recommendHeading: 'Recommended modules',
    recommendSubtitle:
      'Based on your project name, we suggest about {{count}} candidates, grouped by business area. Click a card to add.',
    recommendProjectName: 'Project name: "{{name}}"',
    recommendProjectEmpty: '(empty)',
    recommendGenericTag: 'Generic recommendations',
    recommendKeywords: 'Matched keywords: {{terms}}',
    recommendBuiltInSeed: '(built-in seed)',
    recommendPerGroup: '{{n}} candidate(s)',
    recommendCandidates: 'Recommended modules under {{name}}',
    customModuleHeading: 'Custom module',
    phCustomModuleName: 'Name, e.g. Orders',
    phCustomModuleCode: 'Code, e.g. order',
    groupSelectAria: 'Business group',
    btnAdd: 'Add',
    customHint:
      'Defaults to “Other” if unset; you can pick a canonical group (commerce, orders, etc.) before adding.',
    noCustomModules: 'No custom modules yet',
    joinedTag: 'Added',
    joinedCustomHint: 'Added—configure fields in the next step',
    btnDelete: 'Delete',
    btnRemove: 'Remove',
    selectedByGroupTitle: 'Selected modules (by group)',
    pickModuleFirst: 'No modules yet—add from core, recommendations, or custom above.',
    modulesInGroup: '{{n}} module(s)',
    typeBuiltin: 'Built-in seed',
    typeCustom: 'Custom',
    nFields: '{{n}} field(s)',
    modulePickerAriaSelected: 'selected; click to remove',
    modulePickerAriaUnselected: 'not selected; click the card to add',
    cardBadgeSelected: 'Selected',
    cardCornerJoin: 'Click to add',
    cardCodeLabel: 'Code',
    cardHintIn: 'Included in this export',
    cardHintOut: 'Not included yet',
    cardStateBar: 'Selected · will be in the bundle',
    cardInviteBar: 'Click the card to add',
    fieldConfigTitle: 'Fields',
    fieldConfigLead: 'Configure fields per module. Use tabs to switch modules.',
    fieldConfigCardTitle: 'Module fields',
    fieldConfigActiveModule: 'Current module: {{name}}',
    fieldEmptyTitle: 'Fields',
    fieldEmptyLead: 'Choose at least one module on the Modules step first.',
    fieldNextPickModules: 'Choose modules',
    fieldDeleted: 'Field removed',
    nextToResult: 'Go to export',
    fieldSectionConfigured: 'Configured fields',
    fieldNoFields: 'No fields yet.',
    phFieldLabel: 'Label',
    phFieldKey: 'Field key (ASCII)',
    fieldUsageTitle: 'Where it appears',
    fieldUsageDesc:
      'Control whether this field shows in list, form, or search—no database knowledge needed.',
    fieldBtnDelete: 'Remove',
    fieldManualSection: 'Add field manually',
    fieldBtnAdd: 'Add field',
    fieldErrLabel: 'Enter a label',
    fieldErrKey: 'Enter a field key',
    fieldErrType: 'Choose a field type',
    fieldErrDupKey: 'This field key already exists',
    ftString: 'Text',
    ftStringHint: 'Names, codes, short descriptions (stored as string).',
    ftNumber: 'Number',
    ftNumberHint: 'Quantities, money, scores—integers or decimals.',
    ftBool: 'Yes / No',
    ftBoolHint: 'Two states, e.g. enabled/disabled.',
    ftEnum: 'Options',
    ftEnumHint: 'Pick from a fixed list, e.g. status values.',
    ftDate: 'Date / time',
    ftDateHint: 'A point in time (e.g. created at).',
    fvTable: 'Show in table',
    fvTableDesc: 'Show as a column in the data list.',
    fvForm: 'Show in form',
    fvFormDesc: 'Include when creating or editing a record.',
    fvSearch: 'Searchable',
    fvSearchDesc: 'Allow filtering by this field.',
    fvShortTable: 'List',
    fvShortForm: 'Form',
    fvShortSearch: 'Search',
    recFieldTitleHas: 'More suggested fields',
    recFieldTitleEmpty: 'Suggested fields for this module',
    recFieldLead: 'Import all or one—suggestions are a starting point; edit below anytime.',
    recFieldAlertHasTitle: 'Existing fields stay',
    recFieldAlertHasDesc: 'Import only adds fields that are not already present.',
    recFieldAlertEmptyTitle: 'No fields yet',
    recFieldAlertEmptyDesc: 'Start from suggestions or add everything manually.',
    recFieldSource: 'Source: ',
    recFieldImportAll: 'Import all ({{n}})',
    recFieldAllImported: 'All suggestions are already added',
    recFieldImportedN: 'Imported {{n}} field(s)',
    recFieldNoneLeft: 'Nothing left to import from suggestions.',
    recFieldInternalKey: 'Key: {{key}} (used in generated code)',
    recFieldTypePrefix: 'Type: ',
    recFieldAdded: 'Added「{{label}}」',
    recFieldBtnAdd: 'Add',
    resultTitle: 'Export',
    resultLead: 'Review your schema and download a runnable frontend ZIP.',
    resultBackEdit: 'Back to edit',
    resultRefresh: 'Refresh schema snapshot',
    deliveryCardTitle: 'Generate frontend (ZIP)',
    deliveryAlertTitle: 'Delivery',
    deliveryAlertDesc:
      'Packages a full Vite app in the browser (sidebar, routes, CRUD shell, mock). No real backend.',
    dlProject: 'Project',
    dlStack: 'Stack',
    dlStackTagPrefix: 'Template:',
    dlTemplateFull: 'Full',
    dlTemplateStub: 'Stub/partial',
    dlTemplatePartial: 'Partial',
    dlGroups: 'Business groups',
    dlModules: 'Modules',
    dlFields: 'Fields',
    unnamed: '(unnamed)',
    btnZip: 'Build & download ZIP',
    zipping: 'Packaging…',
    warnNoModule: 'Select at least one module first',
    zipOk: 'ZIP created—download started',
    zipFail: 'Build failed—see console',
    lastDownload: 'Last download',
    fileName: 'File: ',
    fileCount: 'Files: ',
    genMarker: 'Generator: ',
    deliveryNoteReactTs: 'Full app: sidebar, routes, and list/search/form shells are schema-driven.',
    deliveryNoteReactJs: 'Full runnable stack: plain JavaScript/JSX without TypeScript or @types.',
    deliveryNoteVueTs: 'Runnable Vue 3 + Element Plus stub; menu from schema—full CRUD pages still pending.',
    deliveryNoteVueJs: 'Runnable Vue 3 (JS) + Element Plus stub; menu aligned with the TS template.',
    unzipHint: 'After unzip, run:',
    pathPreviewTitle: 'Main paths (example)',
    pathVite: 'vite.config.ts / vite.config.js',
    pathMainReactTs: 'src/layout / src/pages (React + TS + Ant Design · full pipeline)',
    pathMainReactJs: 'src/layout / src/pages (React + JS + Ant Design)',
    pathMainVueTs: 'src/App.vue / src/main.ts (Vue3 + TS + Element Plus stub)',
    pathMainVueJs: 'src/App.vue / src/main.js (Vue3 + JS + Element Plus stub)',
    pathMainDefault: 'src/ (per selected stack)',
    schemaPreviewTitle: 'Schema JSON',
    schemaCopy: 'Copy',
    schemaCopied: 'Copied',
    schemaSavedTitle: 'Schema snapshot saved',
    schemaSavedDesc: '“Generate project” uses this snapshot; edit and regenerate as needed.',
    schemaLead: 'Current wizard configuration as JSON for review or copy.'
  }
}

export type ConsoleMessages = (typeof CONSOLE_MESSAGES)['zh']

export function getConsoleMessages(locale: GeneratorLocale | undefined) {
  return CONSOLE_MESSAGES[locale === 'en' ? 'en' : 'zh']
}

/** 下载成功提示：按技术栈展示模板说明（与生成器 meta.note 语义一致，随控制台语言切换） */
export function getDeliveryStackDescription(stack: FrontendStackCode, intl: ConsoleMessages): string {
  switch (stack) {
    case 'react-ts-antd':
      return intl.deliveryNoteReactTs
    case 'react-js-antd':
      return intl.deliveryNoteReactJs
    case 'vue3-ts-element-plus':
      return intl.deliveryNoteVueTs
    case 'vue3-js-element-plus':
      return intl.deliveryNoteVueJs
  }
}

export function localizeGeneratorCompleteness(
  code: string | null | undefined,
  intl: ConsoleMessages
): string {
  if (code == null || code === '') return ''
  if (code === 'full') return intl.dlTemplateFull
  if (code === 'stub') return intl.dlTemplateStub
  if (code === 'partial') return intl.dlTemplatePartial
  return code
}

/** 前端技术栈卡片（与 FrontendStackCode 一一对应） */
export function getFrontendStackCardCopy(
  locale: GeneratorLocale | undefined,
  code: FrontendStackCode
): { title: string; description: string } {
  const t = getConsoleMessages(locale)
  switch (code) {
    case 'react-ts-antd':
      return { title: t.stackReactTsAntdTitle, description: t.stackReactTsAntdDesc }
    case 'react-js-antd':
      return { title: t.stackReactJsAntdTitle, description: t.stackReactJsAntdDesc }
    case 'vue3-ts-element-plus':
      return { title: t.stackVue3TsTitle, description: t.stackVue3TsDesc }
    case 'vue3-js-element-plus':
      return { title: t.stackVue3JsTitle, description: t.stackVue3JsDesc }
  }
}

export function getFieldTypeOptions(intl: ConsoleMessages): Array<{
  value: GeneratorFieldType
  label: string
  title: string
}> {
  return [
    { value: 'string', label: intl.ftString, title: intl.ftStringHint },
    { value: 'number', label: intl.ftNumber, title: intl.ftNumberHint },
    { value: 'boolean', label: intl.ftBool, title: intl.ftBoolHint },
    { value: 'enum', label: intl.ftEnum, title: intl.ftEnumHint },
    { value: 'date', label: intl.ftDate, title: intl.ftDateHint }
  ]
}

export function getFieldTypeLabel(intl: ConsoleMessages, type: GeneratorFieldType): string {
  return getFieldTypeOptions(intl).find((x) => x.value === type)?.label ?? String(type)
}

export function getFieldVisibilitySwitchMeta(intl: ConsoleMessages): Array<{
  fieldKey: 'table' | 'form' | 'search'
  label: string
  description: string
}> {
  return [
    { fieldKey: 'table', label: intl.fvTable, description: intl.fvTableDesc },
    { fieldKey: 'form', label: intl.fvForm, description: intl.fvFormDesc },
    { fieldKey: 'search', label: intl.fvSearch, description: intl.fvSearchDesc }
  ]
}

export function getFieldVisibilityShortLabels(intl: ConsoleMessages): Record<'table' | 'form' | 'search', string> {
  return {
    table: intl.fvShortTable,
    form: intl.fvShortForm,
    search: intl.fvShortSearch
  }
}
