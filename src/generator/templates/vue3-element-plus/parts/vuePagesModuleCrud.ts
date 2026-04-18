export function vueModuleCrudSfc(isTs: boolean): string {
  const scriptTs = `<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import dayjs, { type Dayjs } from 'dayjs'
import { ElMessage, ElMessageBox } from 'element-plus'
import schemaJson from '../generated/schema.json'
import mockRowsJson from '../generated/mockRows.json'
import type { GenFieldSchema, GenModuleSchema, GenSchema, GenTableRow } from '../types/generated-schema'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { getAppLocale, t } from '../i18n/strings'

const DATA = schemaJson as GenSchema
const MOCK = mockRowsJson as Record<string, Record<string, unknown>[]>

function genRowId(prefix: string) {
  return prefix + '-' + Math.random().toString(36).slice(2, 11)
}

function fieldLabel(f: GenFieldSchema) {
  const loc = getAppLocale()
  if (loc === 'en' && f.label_en) return f.label_en
  return f.label || f.key
}

function findModule(code: string | undefined): GenModuleSchema | undefined {
  if (!code) return undefined
  const decoded = decodeURIComponent(code)
  return getFlatModulesFromSchema(DATA).find((m) => m.code === decoded)
}

const route = useRoute()
const router = useRouter()
const moduleCode = computed(() => String(route.params.moduleCode || ''))
const mod = computed(() => findModule(moduleCode.value))
const searchFields = computed(() => mod.value?.fields.filter((f) => f.search && f.key) ?? [])
const tableFields = computed(() => mod.value?.fields.filter((f) => f.table && f.key) ?? [])
const formFields = computed(() => mod.value?.fields.filter((f) => f.form && f.key) ?? [])

const rows = ref<GenTableRow[]>([])
const searchForm = reactive<Record<string, unknown>>({})
const editForm = reactive<Record<string, unknown>>({})
const drawerOpen = ref(false)
const editingId = ref<string | null>(null)
const filterTick = ref(0)

function loadSeed(m: GenModuleSchema) {
  const raw = (MOCK[m.code] ?? []) as Record<string, unknown>[]
  rows.value = raw.map((r, i) => ({ ...r, __rowId: genRowId(m.code + '-mock-' + i) })) as GenTableRow[]
  Object.keys(searchForm).forEach((k) => delete searchForm[k])
  editingId.value = null
  drawerOpen.value = false
}

watch(
  () => mod.value?.code,
  () => {
    if (mod.value) loadSeed(mod.value)
  },
  { immediate: true }
)

watch(moduleCode, () => {
  if (moduleCode.value && !findModule(moduleCode.value)) router.replace('/')
})

const filteredRows = computed(() => {
  void filterTick.value
  const q = searchForm
  return rows.value.filter((row) =>
    searchFields.value.every((f) => {
      const v = q[f.key]
      if (v === undefined || v === null || v === '') return true
      const cell = row[f.key]
      if (cell === undefined || cell === null) return false
      if (f.type === 'date' && v) {
        let ds: string
        if (typeof v === 'string') ds = v
        else if (typeof v === 'object' && v && typeof (v as { format?: unknown }).format === 'function') {
          ds = (v as Dayjs).format('YYYY-MM-DD')
        } else return false
        return String(cell).startsWith(ds)
      }
      return String(cell).toLowerCase().includes(String(v).toLowerCase())
    })
  )
})

const page = ref(1)
const pageSize = ref(10)

const pagedRows = computed(() => {
  const list = filteredRows.value
  const start = (page.value - 1) * pageSize.value
  return list.slice(start, start + pageSize.value)
})

watch(filteredRows, (list) => {
  const maxPage = Math.max(1, Math.ceil(list.length / pageSize.value) || 1)
  if (page.value > maxPage) page.value = maxPage
})

function normalizeFormValues(values: Record<string, unknown>) {
  const out = { ...values }
  for (const k of Object.keys(out)) {
    const v = out[k]
    if (v != null && typeof v === 'object' && typeof (v as { format?: unknown }).format === 'function') {
      out[k] = (v as Dayjs).format('YYYY-MM-DD')
    }
  }
  return out
}

function openCreate() {
  editingId.value = null
  Object.keys(editForm).forEach((k) => delete editForm[k])
  for (const f of formFields.value) {
    if (f.type === 'boolean') editForm[f.key] = false
    if (f.type === 'enum') editForm[f.key] = 'opt1'
  }
  drawerOpen.value = true
}

function openEdit(row: GenTableRow) {
  editingId.value = row.__rowId
  Object.keys(editForm).forEach((k) => delete editForm[k])
  const init: Record<string, unknown> = { ...row }
  delete init.__rowId
  for (const ff of formFields.value) {
    if (ff.type === 'date' && init[ff.key]) {
      const d = dayjs(String(init[ff.key]))
      if (d.isValid()) init[ff.key] = d
    }
  }
  Object.assign(editForm, init)
  drawerOpen.value = true
}

function submitDrawer() {
  if (!mod.value) return
  const normalized = normalizeFormValues({ ...editForm })
  if (editingId.value) {
    rows.value = rows.value.map((r) =>
      r.__rowId === editingId.value ? { ...r, ...normalized, __rowId: r.__rowId } : r
    )
  } else {
    const id = genRowId(mod.value.code + '-new')
    rows.value = [...rows.value, { ...normalized, __rowId: id } as GenTableRow]
  }
  ElMessage.success(t('crud.toast.saved'))
  drawerOpen.value = false
  editingId.value = null
}

function confirmDelete(row: GenTableRow) {
  ElMessageBox.confirm(t('crud.table.deleteConfirm'), '', {
    confirmButtonText: t('crud.popconfirm.ok'),
    cancelButtonText: t('common.cancel'),
    type: 'warning'
  })
    .then(() => {
      rows.value = rows.value.filter((r) => r.__rowId !== row.__rowId)
    })
    .catch(() => {})
}

function onSearch() {
  filterTick.value++
  page.value = 1
}

function onReset() {
  Object.keys(searchForm).forEach((k) => delete searchForm[k])
  filterTick.value++
  page.value = 1
}
</script>`

  const scriptJs = `<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import dayjs from 'dayjs'
import { ElMessage, ElMessageBox } from 'element-plus'
import schemaJson from '../generated/schema.json'
import mockRowsJson from '../generated/mockRows.json'
import { getFlatModulesFromSchema } from '../utils/schemaModules'
import { getAppLocale, t } from '../i18n/strings'

const DATA = schemaJson
const MOCK = mockRowsJson

function genRowId(prefix) {
  return prefix + '-' + Math.random().toString(36).slice(2, 11)
}

function fieldLabel(f) {
  var loc = getAppLocale()
  if (loc === 'en' && f.label_en) return f.label_en
  return f.label || f.key
}

function findModule(code) {
  if (!code) return undefined
  var decoded = decodeURIComponent(code)
  return getFlatModulesFromSchema(DATA).find(function (m) {
    return m.code === decoded
  })
}

const route = useRoute()
const router = useRouter()
const moduleCode = computed(function () {
  return String(route.params.moduleCode || '')
})
const mod = computed(function () {
  return findModule(moduleCode.value)
})
const searchFields = computed(function () {
  return (mod.value && mod.value.fields ? mod.value.fields : []).filter(function (f) {
    return f.search && f.key
  })
})
const tableFields = computed(function () {
  return (mod.value && mod.value.fields ? mod.value.fields : []).filter(function (f) {
    return f.table && f.key
  })
})
const formFields = computed(function () {
  return (mod.value && mod.value.fields ? mod.value.fields : []).filter(function (f) {
    return f.form && f.key
  })
})

const rows = ref([])
const searchForm = reactive({})
const editForm = reactive({})
const drawerOpen = ref(false)
const editingId = ref(null)
const filterTick = ref(0)

function loadSeed(m) {
  var raw = MOCK[m.code] ?? []
  rows.value = raw.map(function (r, i) {
    return Object.assign({}, r, { __rowId: genRowId(m.code + '-mock-' + i) })
  })
  Object.keys(searchForm).forEach(function (k) {
    delete searchForm[k]
  })
  editingId.value = null
  drawerOpen.value = false
}

watch(
  function () {
    return mod.value && mod.value.code
  },
  function () {
    if (mod.value) loadSeed(mod.value)
  },
  { immediate: true }
)

watch(moduleCode, function () {
  if (moduleCode.value && !findModule(moduleCode.value)) router.replace('/')
})

const filteredRows = computed(function () {
  void filterTick.value
  var q = searchForm
  return rows.value.filter(function (row) {
    return searchFields.value.every(function (f) {
      var v = q[f.key]
      if (v === undefined || v === null || v === '') return true
      var cell = row[f.key]
      if (cell === undefined || cell === null) return false
      if (f.type === 'date' && v) {
        var ds
        if (typeof v === 'string') ds = v
        else if (typeof v === 'object' && v && typeof v.format === 'function') {
          ds = v.format('YYYY-MM-DD')
        } else return false
        return String(cell).startsWith(ds)
      }
      return String(cell).toLowerCase().includes(String(v).toLowerCase())
    })
  })
})

const page = ref(1)
const pageSize = ref(10)

const pagedRows = computed(function () {
  var list = filteredRows.value
  var start = (page.value - 1) * pageSize.value
  return list.slice(start, start + pageSize.value)
})

watch(filteredRows, function (list) {
  var maxPage = Math.max(1, Math.ceil(list.length / pageSize.value) || 1)
  if (page.value > maxPage) page.value = maxPage
})

function normalizeFormValues(values) {
  var out = Object.assign({}, values)
  Object.keys(out).forEach(function (k) {
    var v = out[k]
    if (v != null && typeof v === 'object' && typeof v.format === 'function') {
      out[k] = v.format('YYYY-MM-DD')
    }
  })
  return out
}

function openCreate() {
  editingId.value = null
  Object.keys(editForm).forEach(function (k) {
    delete editForm[k]
  })
  formFields.value.forEach(function (f) {
    if (f.type === 'boolean') editForm[f.key] = false
    if (f.type === 'enum') editForm[f.key] = 'opt1'
  })
  drawerOpen.value = true
}

function openEdit(row) {
  editingId.value = row.__rowId
  Object.keys(editForm).forEach(function (k) {
    delete editForm[k]
  })
  var init = Object.assign({}, row)
  delete init.__rowId
  formFields.value.forEach(function (ff) {
    if (ff.type === 'date' && init[ff.key]) {
      var d = dayjs(String(init[ff.key]))
      if (d.isValid()) init[ff.key] = d
    }
  })
  Object.assign(editForm, init)
  drawerOpen.value = true
}

function submitDrawer() {
  if (!mod.value) return
  var normalized = normalizeFormValues(Object.assign({}, editForm))
  if (editingId.value) {
    rows.value = rows.value.map(function (r) {
      return r.__rowId === editingId.value ? Object.assign({}, r, normalized, { __rowId: r.__rowId }) : r
    })
  } else {
    var id = genRowId(mod.value.code + '-new')
    rows.value = rows.value.concat([Object.assign({}, normalized, { __rowId: id })])
  }
  ElMessage.success(t('crud.toast.saved'))
  drawerOpen.value = false
  editingId.value = null
}

function confirmDelete(row) {
  ElMessageBox.confirm(t('crud.table.deleteConfirm'), '', {
    confirmButtonText: t('crud.popconfirm.ok'),
    cancelButtonText: t('common.cancel'),
    type: 'warning'
  })
    .then(function () {
      rows.value = rows.value.filter(function (r) {
        return r.__rowId !== row.__rowId
      })
    })
    .catch(function () {})
}

function onSearch() {
  filterTick.value++
  page.value = 1
}

function onReset() {
  Object.keys(searchForm).forEach(function (k) {
    delete searchForm[k]
  })
  filterTick.value++
  page.value = 1
}
</script>`

  const template = `<template>
  <div v-if="!mod && moduleCode" class="admin-page-container" style="padding-top: 24px">
    <el-skeleton :rows="8" animated />
  </div>
  <div v-else-if="mod" class="admin-page-container">
    <div class="admin-page-header">
      <div>
        <h2 class="admin-page-header-title">{{ mod.name }}</h2>
        <p class="admin-page-header-desc">{{ t('crud.page.subtitle', { name: mod.name }) }}</p>
      </div>
      <el-button type="primary" size="large" :disabled="!formFields.length" @click="openCreate">{{
        t('crud.action.add')
      }}</el-button>
    </div>
    <div class="admin-crud-stack">
      <div v-if="searchFields.length" class="admin-search-panel">
        <div class="admin-search-title">{{ t('crud.search.title') }}</div>
        <el-form :inline="true" @submit.prevent>
          <el-form-item v-for="f in searchFields" :key="f.key" :label="fieldLabel(f)">
            <el-select
              v-if="f.type === 'enum'"
              v-model="searchForm[f.key]"
              clearable
              :placeholder="t('crud.placeholder.select')"
              style="width: 200px"
            >
              <el-option value="opt1" :label="t('crud.enum.opt1')" />
              <el-option value="opt2" :label="t('crud.enum.opt2')" />
              <el-option value="opt3" :label="t('crud.enum.opt3')" />
            </el-select>
            <el-input-number v-else-if="f.type === 'number'" v-model="searchForm[f.key]" controls-position="right" />
            <el-date-picker
              v-else-if="f.type === 'date'"
              v-model="searchForm[f.key]"
              type="date"
              value-format="YYYY-MM-DD"
              style="width: 200px"
            />
            <el-input v-else v-model="searchForm[f.key]" clearable :placeholder="t('crud.placeholder.keyword')" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSearch">{{ t('crud.search.query') }}</el-button>
            <el-button @click="onReset">{{ t('crud.search.reset') }}</el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="admin-table-panel">
        <div class="admin-table-head">{{ t('crud.table.title') }}</div>
        <el-table :data="pagedRows" row-key="__rowId" stripe border size="small" style="width: 100%">
          <template v-if="tableFields.length">
            <el-table-column
              v-for="f in tableFields"
              :key="f.key"
              :prop="f.key"
              :label="fieldLabel(f)"
              min-width="120"
              show-overflow-tooltip
            />
          </template>
          <el-table-column v-else :label="t('crud.empty.colTitle')" min-width="200">
            <template #default>{{ t('crud.table.colHint') }}</template>
          </el-table-column>
          <el-table-column :label="t('crud.table.ops')" width="168" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" link :disabled="!formFields.length" @click="openEdit(row)">{{
                t('crud.table.edit')
              }}</el-button>
              <el-button type="danger" link @click="confirmDelete(row)">{{ t('crud.table.delete') }}</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div style="padding: 12px 16px; display: flex; justify-content: flex-end">
          <el-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            background
            layout="total, sizes, prev, pager, next, jumper"
            :total="filteredRows.length"
            :page-sizes="[10, 20, 50]"
          />
        </div>
      </div>
    </div>
    <el-drawer v-model="drawerOpen" :title="editingId ? t('crud.drawer.edit') : t('crud.drawer.add')" size="420px">
      <el-form :model="editForm" label-position="top">
        <el-form-item
          v-for="f in formFields"
          :key="f.key"
          :label="fieldLabel(f)"
          :required="f.type !== 'boolean'"
        >
          <el-input v-if="f.type === 'string'" v-model="editForm[f.key]" />
          <el-input-number v-else-if="f.type === 'number'" v-model="editForm[f.key]" style="width: 100%" />
          <el-switch v-else-if="f.type === 'boolean'" v-model="editForm[f.key]" />
          <el-select v-else-if="f.type === 'enum'" v-model="editForm[f.key]" style="width: 100%">
            <el-option value="opt1" :label="t('crud.enum.opt1')" />
            <el-option value="opt2" :label="t('crud.enum.opt2')" />
            <el-option value="opt3" :label="t('crud.enum.opt3')" />
          </el-select>
          <el-date-picker v-else-if="f.type === 'date'" v-model="editForm[f.key]" type="date" style="width: 100%" />
        </el-form-item>
        <el-form-item>
          <el-button @click="drawerOpen = false">{{ t('crud.drawer.cancel') }}</el-button>
          <el-button type="primary" @click="submitDrawer">{{ t('crud.drawer.ok') }}</el-button>
        </el-form-item>
      </el-form>
    </el-drawer>
  </div>
</template>`

  // fix typo in template </</div> -> </div> and </</div> in search panel closing
  return template + '\n\n' + (isTs ? scriptTs : scriptJs)
}
