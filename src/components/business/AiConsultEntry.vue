<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Bot, Send, Sparkles, TriangleAlert } from '@lucide/vue'
import { AI_QUICK_QUESTIONS } from '@/data/mockData'

const router = useRouter()
const question = ref('')
const warning = ref(false)
const input = ref<HTMLTextAreaElement | null>(null)

function useQuestion(value: string) {
  question.value = value
  warning.value = false
  input.value?.focus()
}

function ask(value?: string) {
  const text = (value ?? question.value).trim()
  if (!text) {
    warning.value = true
    input.value?.focus()
    return
  }
  question.value = text
  router.push({ path: '/ai', query: { q: text } })
}
</script>

<template>
  <section class="mt-4 px-4">
    <div class="relative overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-emerald-50 p-4 shadow-card">
      <div class="absolute -right-10 -top-12 h-32 w-32 rounded-full bg-primary/10 blur-2xl" />
      <div class="absolute -bottom-14 -left-8 h-32 w-32 rounded-full bg-secondary/15 blur-2xl" />

      <div class="relative">
        <div class="flex items-center gap-3">
          <div class="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-card">
            <Bot :size="23" />
            <span class="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-secondary" />
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-1.5">
              <h2 class="text-sm font-semibold text-slate-900">AI校园顾问</h2>
              <span class="rounded-full bg-primary/10 px-1.5 py-0.5 text-[9px] font-medium text-primary">首页核心入口</span>
            </div>
            <p class="mt-0.5 text-[11px] text-slate-500">招生、专业、校园生活，问一句就有方向</p>
          </div>
          <Sparkles class="h-4 w-4 text-accent" />
        </div>

        <form class="mt-3" @submit.prevent="ask()">
          <div
            class="rounded-2xl border bg-white p-2.5 transition"
            :class="warning ? 'border-amber-300' : 'border-slate-200 focus-within:border-primary'"
          >
            <textarea
              ref="input"
              v-model="question"
              rows="2"
              maxlength="120"
              aria-label="向AI校园顾问提问"
              placeholder="例如：我的分数适合哪些专业？"
              class="w-full resize-none bg-transparent text-xs leading-5 text-slate-700 outline-none placeholder:text-slate-400"
              @input="warning = false"
              @keydown.enter.exact.prevent="ask()"
            />
            <div class="mt-1 flex items-center justify-between gap-2">
              <p v-if="warning" class="flex items-center gap-1 text-[10px] text-amber-600">
                <TriangleAlert :size="12" />
                请先输入想咨询的问题
              </p>
              <p v-else class="text-[10px] text-slate-400">模拟咨询 · 不会调用真实 AI 服务</p>
              <button
                type="submit"
                class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-medium text-white shadow-card transition active:scale-95"
              >
                <Send :size="13" />
                立即咨询
              </button>
            </div>
          </div>
        </form>

        <div class="mt-3 flex flex-wrap gap-1.5">
          <button
            v-for="item in AI_QUICK_QUESTIONS"
            :key="item"
            type="button"
            class="rounded-full border border-blue-100 bg-white px-2.5 py-1.5 text-[10px] text-slate-600 transition active:scale-95"
            :class="question === item ? 'border-primary text-primary' : ''"
            @click="useQuestion(item)"
          >
            {{ item }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
