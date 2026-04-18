/**
 * Vue3 + Element Plus 占位壳：vue3-ts / vue3-js 共用模板与 UI，**脚本语言严格分离**。
 * - `lang: 'js'`：`<script setup>` 无 lang，纯 JS，不依赖任何 .ts
 * - `lang: 'ts'`：`<script setup lang="ts">` + `./types/schema` 显式类型（与生成物的 JSON 对齐）
 */
export function buildVueElementPlaceholderApp(params: { projectTitle: string; lang: 'ts' | 'js' }): string {
  const { projectTitle, lang } = params
  const title = escapeHtml(projectTitle)

  const scriptTs = `<script setup lang="ts">
import { computed, ref } from 'vue'
import type { GenModulePlaceholder, GenSchemaPlaceholder } from './types/schema'
import schemaJson from './generated/schema.json'

const schema = schemaJson as GenSchemaPlaceholder
const active = ref<string>('home')

function flatModulesFromSchema(s: GenSchemaPlaceholder): GenModulePlaceholder[] {
  const groups = s.groups
  const mods = s.modules
  if (Array.isArray(groups) && groups.length > 0) {
    return groups.flatMap((g) => g.modules ?? [])
  }
  return mods ?? []
}

const modules = computed(() => flatModulesFromSchema(schema))
const tableData = ref<Array<{ col1: string; col2: string }>>([{ col1: '示例', col2: 'mock 行' }])

function onSelect(key: string) {
  active.value = key
}
</script>`

  const scriptJs = `<script setup>
import { computed, ref } from 'vue'
import schema from './generated/schema.json'

const active = ref('home')

function flatModulesFromSchema(s) {
  const groups = s.groups
  const mods = s.modules
  if (Array.isArray(groups) && groups.length > 0) {
    return groups.flatMap(function (g) {
      return Array.isArray(g.modules) ? g.modules : []
    })
  }
  return Array.isArray(mods) ? mods : []
}

const modules = computed(function () {
  return flatModulesFromSchema(schema)
})
const tableData = ref([{ col1: '示例', col2: 'mock 行' }])

function onSelect(key) {
  active.value = key
}
</script>`

  const script = lang === 'ts' ? scriptTs : scriptJs

  return `<template>
  <el-container style="height:100vh">
    <el-aside width="220px">
      <div style="padding:16px;font-weight:700;border-bottom:1px solid var(--el-border-color-lighter)">${title}</div>
      <el-menu :default-active="active" @select="onSelect">
        <el-menu-item index="home">首页</el-menu-item>
        <el-menu-item v-for="m in modules" :key="m.code" :index="'m-' + m.code">{{ m.name }}</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>Vue3 + Element Plus · 占位模板（菜单来自 schema）</el-header>
      <el-main>
        <el-alert type="info" title="占位说明" description="完整按字段生成列表/搜索/表单将与 React 模板对齐；当前可验证菜单与工程可运行。" show-icon />
        <el-table v-if="active !== 'home'" :data="tableData" style="margin-top:16px">
          <el-table-column prop="col1" label="示例列" />
          <el-table-column prop="col2" label="说明" />
        </el-table>
        <div v-else style="margin-top:16px">请从左侧选择一个业务模块，或停留在首页。</div>
      </el-main>
    </el-container>
  </el-container>
</template>

${script}

<style>
html, body, #app {
  height: 100%;
  margin: 0;
}
</style>
`
}

/** 写入 index.html 标题等 */
export function escapeHtmlForVueProject(t: string): string {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
}

function escapeHtml(t: string): string {
  return escapeHtmlForVueProject(t)
}
