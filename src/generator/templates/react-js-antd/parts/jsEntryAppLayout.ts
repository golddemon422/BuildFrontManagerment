export function mainJsx(): string {
  return `import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import App from './App'
import schema from './generated/schema.json'
import { buildAntdTheme } from './config/themePresets'
import { getAppLocale } from './i18n/strings'
import 'antd/dist/reset.css'

const DATA = schema
const antdLocale = getAppLocale() === 'en' ? enUS : zhCN

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ConfigProvider locale={antdLocale} theme={buildAntdTheme(DATA.themePreset, DATA.themeTokens ?? null)}>
      <App />
    </ConfigProvider>
  </React.StrictMode>
)
`
}

export function appJsx(): string {
  return `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import ModuleCrudPage from './pages/ModuleCrudPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/m/:moduleCode" element={<ModuleCrudPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
`
}

export function mainLayoutJsx(): string {
  return [
    "import { Layout, Menu, Typography, theme } from 'antd'",
    "import { Outlet, useLocation, useNavigate } from 'react-router-dom'",
    "import { useEffect, useMemo, useState } from 'react'",
    "import schema from '../generated/schema.json'",
    "import { getFlatModulesFromSchema } from '../utils/schemaModules'",
    "import { DynamicMenuIcon } from '../utils/getMenuIcon'",
    "import { assignUniqueIconNamesFromCodes, HOME_ICON } from '../config/menuIcons'",
    "import { layoutRootClassName, resolveThemePresetId } from '../config/themePresets'",
    "import { t } from '../i18n/strings'",
    "import './sidebarMenu.css'",
    "import './globalLayout.css'",
    '',
    'const DATA = schema',
    '',
    'export default function MainLayout() {',
    '  const navigate = useNavigate()',
    '  const location = useLocation()',
    '  const { token } = theme.useToken()',
    '  const [openKeys, setOpenKeys] = useState([])',
    '',
    '  const presetId = resolveThemePresetId(DATA.themePreset)',
    '  const isDarkSider = presetId === "dark_pro"',
    '',
    '  const groups = useMemo(() => (DATA.groups ?? []).filter((g) => g.modules.length > 0), [])',
    '  const flatMods = useMemo(() => getFlatModulesFromSchema(DATA), [])',
    '',
    '  const navMode = DATA.navMode ?? "double"',
    '  const isSingle = navMode === "single" || navMode === "flat"',
    '  const isMix = navMode === "mix"',
    '  const isDouble = navMode === "double" || navMode === "grouped"',
    '  const navFlat = isSingle || groups.length <= 1',
    '  const useMixMenu = isMix && groups.length > 1',
    '  const useSubMenu = isDouble && !useMixMenu && groups.length > 1',
    '',
    '  const iconEntries = useMemo(() => {',
    '    const e = []',
    '    if (navFlat) {',
    '      flatMods.forEach((m) => e.push({ code: m.code, label: m.name }))',
    '      return e',
    '    }',
    '    if (useMixMenu) {',
    '      for (const g of groups) {',
    '        for (const m of g.modules) e.push({ code: m.code, label: m.name })',
    '      }',
    '      return e',
    '    }',
    '    for (const g of groups) {',
    '      e.push({ code: "g:" + g.code, label: g.name })',
    '      for (const m of g.modules) e.push({ code: m.code, label: m.name })',
    '    }',
    '    return e',
    '  }, [navFlat, useMixMenu, groups, flatMods])',
    '',
    '  const slotIcons = useMemo(() => assignUniqueIconNamesFromCodes(iconEntries), [iconEntries])',
    '',
    '  const selectedKeys = useMemo(() => {',
    '    const m = location.pathname.match(/^\\/m\\/([^/]+)/)',
    '    if (!m) return ["home"]',
    '    const code = decodeURIComponent(m[1])',
    '    return ["m-" + code]',
    '  }, [location.pathname])',
    '',
    '  useEffect(() => {',
    '    if (!useSubMenu) {',
    '      setOpenKeys([])',
    '      return',
    '    }',
    '    const m = location.pathname.match(/^\\/m\\/([^/]+)/)',
    '    if (!m) return',
    '    const code = decodeURIComponent(m[1])',
    '    const hit = groups.find((g) => g.modules.some((x) => x.code === code))',
    '    if (!hit) return',
    '    const gk = "g-" + hit.code',
    '    setOpenKeys((prev) => (prev.includes(gk) ? prev : [...prev, gk]))',
    '  }, [location.pathname, groups, useSubMenu])',
    '',
    '  const menuItems = useMemo(() => {',
    '    let idx = 0',
    '    const nextIcon = () => <DynamicMenuIcon name={slotIcons[idx++]} />',
    '    const home = {',
    '      key: "home",',
    '      icon: <DynamicMenuIcon name={HOME_ICON} />,',
    '      label: t("layout.home"),',
    '    }',
    '    if (navFlat || groups.length <= 1) {',
    '      return [',
    '        home,',
    '        ...flatMods.map((mod) => ({',
    '          key: "m-" + mod.code,',
    '          icon: nextIcon(),',
    '          label: mod.name,',
    '        })),',
    '      ]',
    '    }',
    '    if (useMixMenu) {',
    '      const rest = [home]',
    '      for (const g of groups) {',
    '        rest.push({',
    '          type: "group",',
    '          label: g.name,',
    '          key: "grp-" + g.code,',
    '          children: g.modules.map((mod) => ({',
    '            key: "m-" + mod.code,',
    '            icon: nextIcon(),',
    '            label: mod.name,',
    '          })),',
    '        })',
    '      }',
    '      return rest',
    '    }',
    '    return [',
    '      home,',
    '      ...groups.map((g) => ({',
    '        key: "g-" + g.code,',
    '        icon: nextIcon(),',
    '        label: g.name,',
    '        children: g.modules.map((mod) => ({',
    '          key: "m-" + mod.code,',
    '          icon: nextIcon(),',
    '          label: mod.name,',
    '        })),',
    '      })),',
    '    ]',
    '  }, [flatMods, groups, slotIcons, navFlat, useMixMenu])',
    '',
    '  const brandTitle = (DATA.projectName || t("layout.brandFallback")).trim()',
    '',
    '  return (',
    '    <Layout className={layoutRootClassName(DATA.themePreset)} style={{ minHeight: "100vh", display: "flex", flexDirection: "row" }}>',
    '      <Layout.Sider',
    '        breakpoint="lg"',
    '        collapsedWidth={0}',
    '        width={300}',
    '        theme={isDarkSider ? "dark" : "light"}',
    '        className="admin-sider"',
    '      >',
    '        <div className="admin-sider-brand">',
    '          <div>',
    '            <div>{brandTitle}</div>',
    '            <span className="admin-sider-brand-sub">{t("layout.adminSubtitle")}</span>',
    '          </div>',
    '        </div>',
    '        <Menu',
    '          className="admin-sider-menu"',
    '          mode="inline"',
    '          theme={isDarkSider ? "dark" : "light"}',
    '          selectedKeys={selectedKeys}',
    '          openKeys={useSubMenu ? openKeys : undefined}',
    '          onOpenChange={(keys) => setOpenKeys(keys)}',
    '          style={{ borderInlineEnd: 0, background: "transparent" }}',
    '          items={menuItems}',
    '          onClick={({ key }) => {',
    '            if (key === "home") navigate("/")',
    '            else if (String(key).startsWith("m-"))',
    '              navigate("/m/" + encodeURIComponent(String(key).slice(2)))',
    '          }}',
    '        />',
    '      </Layout.Sider>',
    '      <Layout style={{ flex: 1, minWidth: 0, minHeight: "100vh" }}>',
    '        <Layout.Header',
    '          className="admin-main-header"',
    '          style={{',
    '            background: token.colorBgContainer,',
    '            color: token.colorText,',
    '          }}',
    '        >',
    '          <span>{t("layout.workbench")}</span>',
    '          <Typography.Text type="secondary" style={{ fontWeight: 400 }}>',
    '            {brandTitle}',
    '          </Typography.Text>',
    '        </Layout.Header>',
    '        <Layout.Content',
    '          className="admin-main-content"',
    '          style={{',
    '            flex: 1,',
    '            minWidth: 0,',
    '            display: "flex",',
    '            flexDirection: "column",',
    '            background: token.colorBgLayout,',
    '          }}',
    '        >',
    '          <div className="admin-main-inner">',
    '            <Outlet />',
    '          </div>',
    '        </Layout.Content>',
    '      </Layout>',
    '    </Layout>',
    '  )',
    '}',
    ''
  ].join('\n')
}
