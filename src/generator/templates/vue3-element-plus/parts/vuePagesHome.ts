export function vueHomeSfc(isTs: boolean): string {
  const schemaCast = isTs ? '(schemaJson as GenSchema)' : 'schemaJson'
  const scriptTs = `<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'
import schemaJson from '../generated/schema.json'
import type { GenSchema } from '../types/generated-schema'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { inferHomeScene } from '../utils/inferHomeScene'
import { homeIntroLine, homeMetrics, homeRecentTable } from '../config/homeOverview'
import { getAppLocale, t } from '../i18n/strings'

const DATA = ${schemaCast}
const router = useRouter()
const now = ref(dayjs())
const locale = getAppLocale()
let timer: number | undefined

onMounted(() => {
  dayjs.locale(locale === 'en' ? 'en' : 'zh-cn')
  timer = window.setInterval(() => {
    now.value = dayjs()
  }, 1000)
})

onUnmounted(() => {
  if (timer) window.clearInterval(timer)
})

const modules = computed(() => getFlatModulesFromSchema(DATA))
const scene = computed(() => inferHomeScene(DATA))
const metrics = computed(() => homeMetrics(scene.value, locale))
const recent = computed(() => homeRecentTable(scene.value, locale))
const title = computed(() => (DATA.projectName || t('layout.brandFallback')).trim())

const dateLine = computed(() => {
  if (locale === 'en') return now.value.format('dddd, MMMM D, YYYY · HH:mm:ss')
  const weekdaysZh = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return \`\${now.value.format('YYYY年MM月DD日')} \${weekdaysZh[now.value.day()]} · \${now.value.format('HH:mm:ss')}\`
})
</script>`

  const scriptJs = `<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
import 'dayjs/locale/zh-cn'
import 'dayjs/locale/en'
import schemaJson from '../generated/schema.json'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { inferHomeScene } from '../utils/inferHomeScene'
import { homeIntroLine, homeMetrics, homeRecentTable } from '../config/homeOverview'
import { getAppLocale, t } from '../i18n/strings'

const DATA = schemaJson
const router = useRouter()
const now = ref(dayjs())
const locale = getAppLocale()
let timer

onMounted(function () {
  dayjs.locale(locale === 'en' ? 'en' : 'zh-cn')
  timer = window.setInterval(function () {
    now.value = dayjs()
  }, 1000)
})

onUnmounted(function () {
  if (timer) window.clearInterval(timer)
})

const modules = computed(function () {
  return getFlatModulesFromSchema(DATA)
})
const scene = computed(function () {
  return inferHomeScene(DATA)
})
const metrics = computed(function () {
  return homeMetrics(scene.value, locale)
})
const recent = computed(function () {
  return homeRecentTable(scene.value, locale)
})
const title = computed(function () {
  return (DATA.projectName || t('layout.brandFallback')).trim()
})
const dateLine = computed(function () {
  if (locale === 'en') return now.value.format('dddd, MMMM D, YYYY · HH:mm:ss')
  var weekdaysZh = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  return (
    now.value.format('YYYY年MM月DD日') +
    ' ' +
    weekdaysZh[now.value.day()] +
    ' · ' +
    now.value.format('HH:mm:ss')
  )
})
</script>`

  return `<template>
  <div class="admin-page-container">
    <div class="admin-dashboard">
      <el-row :gutter="20">
        <el-col :xs="24" :lg="16">
          <section class="admin-dash-welcome">
            <h2 class="admin-dash-welcome-title">{{ t('home.welcome', { name: title }) }}</h2>
            <p style="color: var(--el-text-color-secondary); margin: 0 0 8px 0">{{ dateLine }}</p>
            <p style="margin: 0; line-height: 1.65">{{ homeIntroLine(scene, locale) }}</p>
          </section>
          <section style="margin-top: 24px">
            <h4 class="admin-page-header" style="border: none; padding: 0; margin-bottom: 12px">
              {{ t('home.section.stats') }}
            </h4>
            <el-row :gutter="16">
              <el-col v-for="x in metrics" :key="x.key" :xs="24" :sm="12" :md="6">
                <el-card shadow="hover" class="admin-dash-stat-card">
                  <div style="font-size: 12px; color: var(--el-text-color-secondary)">{{ x.title }}</div>
                  <div style="font-size: 22px; font-weight: 700; margin-top: 6px">
                    {{ x.value }} <small v-if="x.suffix" style="font-weight: 500">{{ x.suffix }}</small>
                  </div>
                </el-card>
              </el-col>
            </el-row>
          </section>
          <section style="margin-top: 24px">
            <h4 class="admin-page-header" style="border: none; padding: 0; margin-bottom: 12px">
              {{ t('home.section.shortcuts') }}
            </h4>
            <el-row :gutter="16" style="max-width: 960px">
              <el-col v-for="m in modules.slice(0, 8)" :key="m.code" :xs="12" :sm="8" :md="6">
                <el-card shadow="hover" class="admin-dash-shortcut-card" @click="router.push('/m/' + encodeURIComponent(m.code))">
                  <div style="font-weight: 600">{{ m.name }}</div>
                  <div style="font-size: 12px; color: var(--el-text-color-secondary); margin-top: 6px">
                    {{ t('home.shortcut.hint') }}
                  </div>
                </el-card>
              </el-col>
            </el-row>
            <p v-if="modules.length > 8" style="color: var(--el-text-color-secondary); font-size: 13px; margin-top: 12px">
              {{ t('home.moreModules') }}
            </p>
          </section>
        </el-col>
        <el-col :xs="24" :lg="8">
          <el-card shadow="never" class="admin-dash-recent-card">
            <template #header>
              <div style="display: flex; justify-content: space-between; align-items: center">
                <span>{{ t('home.section.recent') }}</span>
                <el-button type="primary" link @click="location.reload()">{{ t('home.refresh') }}</el-button>
              </div>
            </template>
            <el-table :data="recent.data" size="small" stripe>
              <el-table-column
                v-for="c in recent.columns"
                :key="c.dataIndex"
                :prop="c.dataIndex"
                :label="c.title"
              />
            </el-table>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

${isTs ? scriptTs : scriptJs}
`
}
