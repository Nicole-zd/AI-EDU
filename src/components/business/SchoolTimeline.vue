<script setup lang="ts">
import type { SchoolTimelineItem } from '@/types'

defineProps<{ items: SchoolTimelineItem[] }>()
</script>

<template>
  <div class="relative mt-4">
    <div class="absolute left-2 top-2 h-[calc(100%-16px)] w-px bg-blue-100 md:left-0 md:top-2 md:h-px md:w-full" />

    <div class="space-y-4 md:grid md:grid-cols-5 md:gap-3 md:space-y-0">
      <div v-for="item in items" :key="item.year" class="relative pl-7 md:pl-0 md:pt-5">
        <span class="absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-white bg-primary shadow-card md:top-0" />
        <p class="text-sm font-semibold text-primary">{{ item.year }}</p>
        <h3 class="mt-1 text-xs font-semibold text-slate-800">{{ item.title }}</h3>
        <p class="mt-1 text-[10px] leading-4 text-slate-500">{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>
