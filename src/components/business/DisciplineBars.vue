<script setup lang="ts">
import { computed } from 'vue'
import type { DisciplineStat } from '@/types'

const props = defineProps<{ items: DisciplineStat[] }>()

const maxCount = computed(() => Math.max(...props.items.map((item) => item.count), 1))

const toneClass: Record<DisciplineStat['tone'], string> = {
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
}
</script>

<template>
  <div class="mt-4 space-y-3">
    <div v-for="item in items" :key="item.category">
      <div class="flex items-center justify-between text-[11px]">
        <span class="font-medium text-slate-700">{{ item.category }}</span>
        <span class="text-slate-400">{{ item.count }} 个模拟专业</span>
      </div>
      <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          class="h-full rounded-full transition-all duration-500"
          :class="toneClass[item.tone]"
          :style="{ width: `${(item.count / maxCount) * 100}%` }"
        />
      </div>
    </div>
  </div>
</template>
