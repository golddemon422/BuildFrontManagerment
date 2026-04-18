export function vueMainLayoutSfc(isTs: boolean): string {
  const scriptTs = `<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { buildAdminMenu } from '../utils/adminMenu'
import { t } from '../i18n/strings'
import DynamicMenuIcon from '../components/DynamicMenuIcon.vue'

const { brandTitle, navFlat, useMixMenu, useSubMenu, flatMenu, mixGroups, subGroups, HOME_ICON, modPath } =
  buildAdminMenu()

const route = useRoute()
const activePath = computed(() => route.path)
const opened = ref<string[]>([])

watch(
  () => route.path,
  () => {
    if (!useSubMenu) {
      opened.value = []
      return
    }
    const m = route.path.match(/^\\/m\\/([^/]+)/)
    if (!m) {
      opened.value = []
      return
    }
    const code = decodeURIComponent(m[1])
    const hit = subGroups.find((sg) => sg.modules.some((x) => x.code === code))
    opened.value = hit ? ['g-' + hit.code] : []
  },
  { immediate: true }
)
</script>`

  const scriptJs = `<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { buildAdminMenu } from '../utils/adminMenu'
import { t } from '../i18n/strings'
import DynamicMenuIcon from '../components/DynamicMenuIcon.vue'

const menu = buildAdminMenu()
const brandTitle = menu.brandTitle
const navFlat = menu.navFlat
const useMixMenu = menu.useMixMenu
const useSubMenu = menu.useSubMenu
const flatMenu = menu.flatMenu
const mixGroups = menu.mixGroups
const subGroups = menu.subGroups
const HOME_ICON = menu.HOME_ICON
const modPath = menu.modPath

const route = useRoute()
const activePath = computed(function () {
  return route.path
})
const opened = ref([])

watch(
  function () {
    return route.path
  },
  function () {
    if (!useSubMenu) {
      opened.value = []
      return
    }
    const m = route.path.match(/^\\/m\\/([^/]+)/)
    if (!m) {
      opened.value = []
      return
    }
    const code = decodeURIComponent(m[1])
    const hit = subGroups.find(function (sg) {
      return sg.modules.some(function (x) {
        return x.code === code
      })
    })
    opened.value = hit ? ['g-' + hit.code] : []
  },
  { immediate: true }
)
</script>`

  return `<template>
  <el-container class="admin-root" style="min-height: 100vh">
    <el-aside width="268px" class="admin-sider-wrap">
      <div class="admin-sider-brand">
        <div>
          <div>{{ brandTitle || t('layout.brandFallback') }}</div>
          <span class="admin-sider-brand-sub">{{ t('layout.adminSubtitle') }}</span>
        </div>
      </div>
      <el-menu
        :key="route.fullPath"
        :default-active="activePath"
        :default-openeds="opened"
        router
        class="admin-el-menu"
      >
        <el-menu-item index="/">
          <DynamicMenuIcon :name="HOME_ICON" />
          <span>{{ t('layout.home') }}</span>
        </el-menu-item>

        <template v-if="navFlat">
          <el-menu-item v-for="item in flatMenu" :key="item.mod.code" :index="item.path">
            <DynamicMenuIcon :name="item.icon" />
            <span>{{ item.mod.name }}</span>
          </el-menu-item>
        </template>

        <template v-else-if="useMixMenu">
          <el-menu-item-group v-for="g in mixGroups" :key="g.code" :title="g.name">
            <el-menu-item v-for="m in g.items" :key="m.code" :index="modPath(m.code)">
              <DynamicMenuIcon :name="m.icon" />
              <span>{{ m.name }}</span>
            </el-menu-item>
          </el-menu-item-group>
        </template>

        <template v-else-if="useSubMenu">
          <el-sub-menu v-for="sg in subGroups" :key="sg.code" :index="'g-' + sg.code">
            <template #title>
              <DynamicMenuIcon :name="sg.groupIcon" />
              <span>{{ sg.name }}</span>
            </template>
            <el-menu-item v-for="m in sg.modules" :key="m.code" :index="modPath(m.code)">
              <DynamicMenuIcon :name="m.icon" />
              <span>{{ m.name }}</span>
            </el-menu-item>
          </el-sub-menu>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="admin-main-header">
        <span>{{ t('layout.workbench') }}</span>
        <span style="opacity: 0.75">{{ brandTitle }}</span>
      </el-header>
      <el-main class="admin-main-inner">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

${isTs ? scriptTs : scriptJs}
`
}
