<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { ArrowRight, Maximize2, Sparkles, X } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { useAppStore } from '@/stores/app'
import { SCHOOL_STATS } from '@/data/mockData'

const appStore = useAppStore()
const schoolName = computed(() => appStore.schoolName)
const panoramaOpen = ref(false)

function openPanorama() {
  panoramaOpen.value = true
}

function closePanorama() {
  panoramaOpen.value = false
}

watch(panoramaOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <section class="px-4">
    <div class="relative h-[310px] overflow-hidden rounded-[28px] bg-primary shadow-card sm:h-[340px] md:h-[380px]">
      <div class="absolute inset-0">
        <SmartImage src="/images/campus-hero.jpg" alt="校园建筑与草坪氛围图" />
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-primary/25" />
      <div class="absolute -right-16 -top-20 h-52 w-52 rounded-full bg-primary/40 blur-2xl" />

      <div class="relative flex h-full flex-col justify-between p-5 text-white">
        <div class="flex items-start justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px] backdrop-blur">
            <Sparkles :size="12" />
            校园智能服务平台
          </span>
          <span class="rounded-full bg-black/25 px-2 py-1 text-[9px] backdrop-blur">图片为氛围示意</span>
        </div>

        <div>
          <h1 class="text-2xl font-semibold leading-tight">{{ schoolName }}</h1>
          <p class="mt-1.5 text-[11px] text-white/80">工科特色 · 产教融合 · 智慧校园</p>
          <p class="mt-3 max-w-[280px] text-[13px] font-medium leading-6 text-white">
            从这里出发，把好奇心变成未来的竞争力。
          </p>

          <div class="mt-4 flex items-center gap-2">
            <RouterLink
              to="/school"
              class="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary transition active:scale-95"
            >
              了解学校
              <ArrowRight :size="14" />
            </RouterLink>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur transition active:scale-95"
              @click="openPanorama"
            >
              <Maximize2 :size="13" />
              校园全景
            </button>
          </div>

          <div class="mt-5 grid grid-cols-3 gap-2 border-t border-white/20 pt-3">
            <div v-for="stat in SCHOOL_STATS" :key="stat.label">
              <p class="text-base font-semibold leading-none">
                {{ stat.value }}<span class="ml-0.5 text-[10px] font-normal">{{ stat.unit }}</span>
              </p>
              <p class="mt-1 text-[9px] text-white/65">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div
        v-if="panoramaOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-5"
        @click.self="closePanorama"
      >
        <div class="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div class="relative h-56 sm:h-72">
            <SmartImage src="/images/campus-panorama.jpg" alt="校园全景氛围图" />
            <button
              type="button"
              class="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition active:scale-95"
              aria-label="关闭校园全景"
              @click="closePanorama"
            >
              <X :size="17" />
            </button>
          </div>
          <div class="p-5">
            <h2 class="text-base font-semibold text-slate-900">{{ schoolName }}</h2>
            <p class="mt-1.5 text-xs leading-5 text-slate-500">
              校园全景为氛围示意图，非演示学校实景。点击“了解学校”查看模拟学校介绍。
            </p>
            <div class="mt-4 flex gap-2">
              <button
                type="button"
                class="flex-1 rounded-xl bg-slate-100 py-2.5 text-xs font-medium text-slate-600"
                @click="closePanorama"
              >
                关闭
              </button>
              <RouterLink
                to="/school"
                class="flex-1 rounded-xl bg-primary py-2.5 text-center text-xs font-medium text-white"
                @click="closePanorama"
              >
                了解学校
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>
