<script setup lang="ts">
import type { Component } from 'vue'
import {
  School,
  Compass,
  Users,
  GraduationCap,
  TrendingUp,
  Backpack,
  ArrowUpRight,
} from '@lucide/vue'
import { QUICK_ENTRIES } from '@/data/mockData'
import type { EntryItem } from '@/types'

const iconMap: Record<string, Component> = {
  School,
  Compass,
  Users,
  GraduationCap,
  TrendingUp,
  Backpack,
}

const toneClass: Record<EntryItem['tone'], string> = {
  primary: 'bg-blue-50 text-primary',
  secondary: 'bg-emerald-50 text-secondary',
  accent: 'bg-orange-50 text-accent',
}
</script>

<template>
  <section class="mt-6 px-4">
    <div class="flex items-end justify-between px-1">
      <div>
        <h2 class="section-title">核心业务入口</h2>
        <p class="section-subtitle">从了解到报考，一站式探索</p>
      </div>
      <span class="text-[10px] text-slate-400">模拟功能</span>
    </div>

    <div class="mt-3 grid grid-cols-3 gap-2.5 md:grid-cols-6">
      <RouterLink
        v-for="entry in QUICK_ENTRIES"
        :key="entry.id"
        :to="entry.route"
        class="group relative flex flex-col items-start rounded-2xl bg-white p-3 shadow-card transition active:scale-95"
      >
        <ArrowUpRight class="absolute right-2.5 top-2.5 h-3 w-3 text-slate-300 group-hover:text-primary" />
        <div class="flex h-10 w-10 items-center justify-center rounded-xl" :class="toneClass[entry.tone]">
          <component :is="iconMap[entry.icon]" :size="20" :stroke-width="2" />
        </div>
        <p class="mt-2.5 text-xs font-medium text-slate-800">{{ entry.title }}</p>
        <p class="mt-0.5 text-[10px] text-slate-400">{{ entry.subtitle }}</p>
      </RouterLink>
    </div>
  </section>
</template>
