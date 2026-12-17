<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X, Sparkles, Info } from '@lucide/vue'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const appStore = useAppStore()
const schoolName = computed(() => appStore.schoolName)

const searchOpen = ref(false)
const keyword = ref('')
const searchInput = ref<HTMLInputElement | null>(null)

async function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    await nextTick()
    searchInput.value?.focus()
  }
}

function submitSearch() {
  const value = keyword.value.trim()
  router.push({ path: '/majors', query: value ? { keyword: value } : {} })
  searchOpen.value = false
}
</script>

<template>
  <header class="px-5 pb-3 pt-5">
    <div class="flex items-center justify-between gap-3">
      <div class="flex min-w-0 items-center gap-2.5">
        <div class="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-card">
          <span class="text-lg font-bold leading-none">Z</span>
          <Sparkles class="absolute -right-1 -top-1 h-3.5 w-3.5 text-accent" :stroke-width="2.6" />
        </div>
        <div class="min-w-0">
          <p class="text-[15px] font-semibold leading-tight text-slate-900">智校AI</p>
          <p class="truncate text-[11px] text-slate-400">{{ schoolName }}</p>
        </div>
      </div>

      <button
        type="button"
        class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-card transition active:scale-95"
        :aria-label="searchOpen ? '关闭搜索' : '搜索专业'"
        @click="toggleSearch"
      >
        <X v-if="searchOpen" :size="18" />
        <Search v-else :size="18" />
      </button>
    </div>

    <div class="mt-3 flex items-start gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[10px] leading-4 text-amber-700">
      <Info class="mt-0.5 h-3.5 w-3.5 shrink-0" :stroke-width="2.2" />
      <span>演示数据均为模拟数据，高校与相关内容均为虚构，仅用于产品展示。</span>
    </div>

    <form v-if="searchOpen" class="mt-3 flex gap-2" @submit.prevent="submitSearch">
      <input
        ref="searchInput"
        v-model="keyword"
        type="search"
        maxlength="40"
        placeholder="搜索专业名称或关键词"
        class="min-w-0 flex-1 rounded-xl border border-blue-100 bg-white px-3 py-2 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-primary"
      />
      <button
        type="submit"
        class="shrink-0 rounded-xl bg-primary px-4 text-xs font-medium text-white transition active:scale-95"
      >
        搜索
      </button>
    </form>
  </header>
</template>
