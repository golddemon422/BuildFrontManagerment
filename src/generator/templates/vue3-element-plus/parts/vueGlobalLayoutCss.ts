/** Element Plus 后台全局样式（与 React 版 spacing / 字号阶梯对齐） */
export function vueGlobalLayoutCss(): string {
  return `/* 与 admin 设计阶梯一致 — 主题色走 Element Plus + applyRootTheme */
html, body, #app {
  height: 100%;
  margin: 0;
}

.admin-root {
  --admin-space-xs: 8px;
  --admin-space-sm: 12px;
  --admin-space-md: 16px;
  --admin-space-lg: 24px;
  --admin-space-xl: 32px;
  --admin-radius-card: 12px;
  --admin-font-page: 20px;
  --admin-font-module: 16px;
  --admin-font-body: 14px;
  --admin-font-caption: 12px;
}

.admin-main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  min-height: 52px;
  font-weight: 600;
  font-size: 15px;
  border-bottom: 1px solid var(--el-border-color-lighter);
  background: var(--el-bg-color);
  color: var(--el-text-color-primary);
}

.admin-main-inner {
  flex: 1;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: var(--admin-space-lg) var(--admin-space-lg) 28px;
  background: var(--el-bg-color-page);
  min-height: 0;
}

.admin-page-container {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
}

.admin-page-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px 24px;
  margin-bottom: 20px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.admin-page-header-title {
  margin: 0;
  font-size: var(--admin-font-page);
  font-weight: 700;
  line-height: 1.35;
  color: var(--el-text-color-primary);
}

.admin-page-header-desc {
  margin-top: var(--admin-space-sm);
  font-size: var(--admin-font-body);
  color: var(--el-text-color-secondary);
  line-height: 1.65;
  max-width: 960px;
}

.admin-crud-stack {
  display: flex;
  flex-direction: column;
  gap: var(--admin-space-md);
}

.admin-search-panel {
  padding: var(--admin-space-md) var(--admin-space-lg);
  border-radius: var(--admin-radius-card);
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
}

.admin-search-title {
  font-weight: 600;
  font-size: var(--admin-font-body);
  margin-bottom: var(--admin-space-sm);
  color: var(--el-text-color-primary);
}

.admin-table-panel {
  border-radius: var(--admin-radius-card);
  border: 1px solid var(--el-border-color-lighter);
  background: var(--el-bg-color);
  overflow: hidden;
}

.admin-table-head {
  padding: var(--admin-space-md) var(--admin-space-lg);
  border-bottom: 1px solid var(--el-border-color-lighter);
  font-weight: 600;
  font-size: var(--admin-font-body);
}

.admin-table-ops .el-button.is-link {
  padding: 0 6px;
  height: auto;
}

.dark .admin-sider-wrap {
  box-shadow: 2px 0 16px rgba(0, 0, 0, 0.45);
}

.admin-sider-wrap {
  border-right: 1px solid var(--el-border-color);
  background: var(--el-bg-color-overlay);
}

.admin-sider-brand {
  min-height: 64px;
  display: flex;
  align-items: center;
  padding: 0 20px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.35;
  border-bottom: 1px solid var(--el-border-color);
}

.admin-sider-brand-sub {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  font-weight: 500;
  color: var(--el-text-color-secondary);
}

.admin-dash-welcome-title {
  font-size: 26px !important;
  font-weight: 700 !important;
  margin: 0 0 8px !important;
}

.admin-dash-stat-card {
  border-radius: var(--admin-radius-card) !important;
}

.admin-dash-shortcut-card {
  cursor: pointer;
  border-radius: var(--admin-radius-card) !important;
  transition: box-shadow 0.2s, transform 0.15s;
}

.admin-dash-shortcut-card:hover {
  transform: translateY(-1px);
}

.el-table {
  --el-table-header-text-color: var(--el-text-color-primary);
}

.el-form-item__label {
  font-size: var(--admin-font-body);
}

.dark .el-input__wrapper {
  background-color: var(--el-fill-color-blank);
  box-shadow: 0 0 0 1px var(--el-border-color) inset;
}

.dark .el-table th.el-table__cell {
  background: var(--el-fill-color-light);
}
`
}
