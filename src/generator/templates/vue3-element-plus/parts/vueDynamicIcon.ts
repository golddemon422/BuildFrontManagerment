export function vueDynamicMenuIconVue(isTs: boolean): string {
  const scriptTs = `<script setup lang="ts">
import * as Icons from '@element-plus/icons-vue'
import { computed } from 'vue'
import { toEpIcon } from '../config/antToEpIcon'

const props = defineProps<{ name: string }>()

const Cmp = computed(() => {
  const ep = toEpIcon(props.name)
  const pool = Icons as Record<string, typeof Icons.Grid>
  return pool[ep] ?? Icons.Grid
})
</script>`

  const scriptJs = `<script setup>
import * as Icons from '@element-plus/icons-vue'
import { computed } from 'vue'
import { toEpIcon } from '../config/antToEpIcon'

const props = defineProps({
  name: { type: String, required: true }
})

const Cmp = computed(function () {
  const ep = toEpIcon(props.name)
  const pool = Icons
  return pool[ep] ?? Icons.Grid
})
</script>`

  return `<template>
  <el-icon class="admin-menu-icon"><component :is="Cmp" /></el-icon>
</template>

${isTs ? scriptTs : scriptJs}
`
}

