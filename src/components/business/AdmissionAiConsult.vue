<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ArrowUpRight, Bot } from '@lucide/vue'

const props = defineProps<{
  question: string
  filters: Record<string, string>
}>()

const router = useRouter()

function ask() {
  router.push({
    path: '/ai',
    query: { q: props.question, module: 'admission', ...props.filters },
  })
}
</script>

<template>
  <div class="rounded-2xl bg-gradient-to-br from-primary to-blue-500 p-4 text-white shadow-card">
    <div class="flex items-center gap-2">
      <Bot :size="18" />
      <h2 class="text-sm font-semibold">把当前条件交给 AI 顾问</h2>
    </div>
    <p class="mt-1.5 text-[11px] text-white/75">当前仅传递查询参数，不表示已进行真实招生数据分析。</p>
    <button
      type="button"
      class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-primary"
      @click="ask"
    >
      咨询AI顾问
      <ArrowUpRight :size="13" />
    </button>
  </div>
</template>
