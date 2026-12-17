<script setup lang="ts">
import { ArrowUpRight, Sparkles } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { SCHOOL_FEATURES } from '@/data/mockData'
</script>

<template>
  <section class="mt-7 px-4">
    <div class="flex items-end justify-between px-1">
      <div>
        <h2 class="section-title">学校特色</h2>
        <p class="section-subtitle">实验室、实践场景与学习空间</p>
      </div>
      <span class="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] text-secondary">
        <Sparkles :size="11" />
        模拟展示
      </span>
    </div>

    <div class="mt-3 grid grid-cols-2 gap-2.5">
      <RouterLink
        v-for="(feature, index) in SCHOOL_FEATURES"
        :key="feature.id"
        :to="feature.route"
        class="group relative overflow-hidden rounded-2xl bg-white shadow-card transition active:scale-[0.98]"
        :class="index === 0 ? 'col-span-2' : ''"
      >
        <div :class="index === 0 ? 'h-36' : 'h-24'">
          <SmartImage :src="feature.image" :alt="`${feature.title}配图`" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
        <div class="absolute inset-x-0 bottom-0 p-3 text-white">
          <div class="flex items-center justify-between gap-2">
            <span class="rounded-full bg-white/20 px-2 py-0.5 text-[9px] backdrop-blur">{{ feature.tag }}</span>
            <ArrowUpRight class="h-3.5 w-3.5 text-white/80" />
          </div>
          <h3 class="mt-2 text-[13px] font-semibold">{{ feature.title }}</h3>
          <p class="mt-1 line-clamp-2 text-[10px] leading-4 text-white/80">{{ feature.description }}</p>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
