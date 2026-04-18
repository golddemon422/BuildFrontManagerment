export function globalLayoutCss(): string {
  return `/* 设计 token：间距 8/12/16/24/32，组件随 Ant Design + 主题 preset 走 token */
.admin-root {
  --admin-space-xs: 8px;
  --admin-space-sm: 12px;
  --admin-space-md: 16px;
  --admin-space-lg: 24px;
  --admin-space-xl: 32px;
  --admin-radius-card: 12px;
  --admin-shadow-card: 0 1px 2px rgba(15, 23, 42, 0.06), 0 4px 16px rgba(15, 23, 42, 0.04);
  --admin-font-page: 20px;
  --admin-font-module: 16px;
  --admin-font-title: 20px;
  --admin-font-body: 14px;
  --admin-font-caption: 12px;
}

.admin-search-form-grid .ant-col {
  min-width: 0;
}

.admin-search-form-grid .ant-form-item {
  max-width: 100%;
}

.admin-search-form-grid .ant-form-item-control-input-content {
  min-width: 0;
}

.admin-root.ant-layout {
  display: flex !important;
  flex-direction: row !important;
  align-items: stretch;
  min-height: 100vh;
}

.admin-main-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  min-height: 52px;
  font-weight: 600;
  font-size: 15px;
  border-bottom: 1px solid var(--ant-color-border-secondary, #f0f0f0);
}

.admin-main-content {
  margin: 0;
  padding: 0;
  min-height: 0;
  flex: 1 1 auto;
  min-width: 0;
}

.admin-main-inner {
  flex: 1 1 auto;
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: var(--admin-space-lg) var(--admin-space-lg) 28px;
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
  border-bottom: 1px solid var(--ant-color-split, rgba(5, 5, 5, 0.06));
}

.admin-page-header-main {
  flex: 1 1 320px;
  min-width: 0;
}

.admin-page-header-title {
  margin: 0 !important;
  font-weight: 700 !important;
  font-size: var(--admin-font-page) !important;
  line-height: 1.35 !important;
}

.admin-page-header-desc {
  margin-top: var(--admin-space-sm);
  font-size: var(--admin-font-body);
  line-height: 1.65;
  color: var(--ant-color-text-secondary);
  max-width: 960px;
}

.admin-page-header-extra {
  flex: 0 0 auto;
}

.admin-search-panel {
  width: 100%;
  border-radius: var(--admin-radius-card);
  box-shadow: var(--admin-shadow-card);
}

.admin-search-panel .ant-form-item-label > label {
  font-size: var(--admin-font-body);
  height: auto;
  line-height: 1.4;
}

.admin-search-panel .ant-input,
.admin-search-panel .ant-input-affix-wrapper,
.admin-search-panel .ant-select-selector,
.admin-search-panel .ant-picker {
  min-height: 40px;
  font-size: var(--admin-font-body);
}

.admin-search-panel .ant-form-item {
  margin-bottom: 0;
}

.admin-search-actions {
  text-align: right;
  margin-top: var(--admin-space-md);
  padding-top: var(--admin-space-sm);
  border-top: 1px solid var(--ant-color-split, rgba(5, 5, 5, 0.06));
}

.admin-table-panel {
  width: 100%;
  border-radius: var(--admin-radius-card);
  box-shadow: var(--admin-shadow-card);
}

.admin-table-panel .ant-table-wrapper {
  width: 100%;
}

.admin-data-table .ant-table {
  font-size: var(--admin-font-body);
}

.admin-data-table .ant-table-thead > tr > th {
  font-weight: 700;
  font-size: var(--admin-font-body);
}

.admin-data-table .ant-table-tbody > tr > td {
  padding-top: 14px;
  padding-bottom: 14px;
}

.admin-table-panel .ant-pagination {
  margin-top: var(--admin-space-md) !important;
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.admin-table-op-link {
  padding: 0 2px;
  height: auto;
  font-size: var(--admin-font-body);
}

.admin-crud-stack {
  display: flex;
  flex-direction: column;
  gap: var(--admin-space-md);
  width: 100%;
}

/* 首页：Dashboard 左右分栏 + 栅格 */
.admin-dashboard {
  width: 100%;
}

.admin-dash-main-col {
  display: flex;
  flex-direction: column;
  gap: var(--admin-space-xl);
  min-width: 0;
}

.admin-dash-side-col {
  min-width: 0;
}

.admin-dash-section {
  margin: 0;
}

.admin-dash-section-title {
  margin: 0 0 var(--admin-space-md) 0 !important;
  font-weight: 600 !important;
  font-size: var(--admin-font-module) !important;
}

.admin-dash-welcome-title {
  margin: 0 0 var(--admin-space-sm) 0 !important;
  font-weight: 700 !important;
  font-size: var(--admin-font-page) !important;
}

.admin-dash-welcome-meta {
  margin-bottom: var(--admin-space-xs) !important;
  font-size: var(--admin-font-body);
}

.admin-dash-welcome-desc {
  margin-bottom: 0 !important;
  font-size: var(--admin-font-body);
  line-height: 1.65;
  color: var(--ant-color-text);
}

.admin-dash-stat-card {
  border-radius: var(--admin-radius-card);
  box-shadow: var(--admin-shadow-card);
  min-height: 108px;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.admin-dash-stat-card:hover {
  box-shadow:
    0 4px 12px rgba(15, 23, 42, 0.08),
    0 2px 4px rgba(15, 23, 42, 0.04);
  transform: translateY(-1px);
}

.admin-dash-stat-card .ant-statistic-title {
  font-size: var(--admin-font-caption);
  color: var(--ant-color-text-secondary);
}

.admin-dash-stat-card .ant-statistic-content {
  font-size: 22px;
  font-weight: 600;
}

.admin-dash-shortcut-card {
  border-radius: var(--admin-radius-card);
  box-shadow: var(--admin-shadow-card);
  min-height: 96px;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.admin-dash-shortcut-card:hover {
  box-shadow:
    0 4px 12px rgba(15, 23, 42, 0.08),
    0 2px 4px rgba(15, 23, 42, 0.04);
  transform: translateY(-1px);
}

.admin-dash-shortcut-name {
  font-size: var(--admin-font-body);
}

.admin-dash-shortcut-hint {
  margin-top: var(--admin-space-sm);
}

.admin-dash-more-hint {
  display: block;
  margin-top: var(--admin-space-sm);
  font-size: var(--admin-font-caption);
}

.admin-dash-recent-card {
  border-radius: var(--admin-radius-card);
  box-shadow: var(--admin-shadow-card);
}

.admin-dash-recent-table .ant-table-tbody > tr > td {
  padding-top: 12px;
  padding-bottom: 12px;
}
`
}
