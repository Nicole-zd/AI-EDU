<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight, BookOpenText } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { getMajorCountByCollege } from '@/data/majors'
import type { College } from '@/types'

const props = withDefaults(
  defineProps<{
    college: College
    compact?: boolean
  }>(),
  { compact: false },
)

const majorCount = computed(() => getMajorCountByCollege(props.college.id))

const accentClass: Record<College['accent'], string> = {
  primary: 'text-primary bg-blue-50',
  secondary: 'text-secondary bg-emerald-50',
  accent: 'text-accent bg-orange-50',
}
</script>

<template>
  <RouterLink
    :to="`/colleges/${college.id}`"
    class="group block overflow-hidden rounded-2xl bg-white shadow-card transition active:scale-[0.99]"
  >
    <div class="relative" :class="compact ? 'h-24' : 'h-36'">
      <SmartImage :src="college.image" :alt="`${college.name}氛围图`" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
      <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-slate-700 backdrop-blur">
        {{ college.category }}
      </span>
      <ArrowUpRight class="absolute right-3 top-3 h-4 w-4 text-white" />
      <div class="absolute inset-x-0 bottom-0 p-3 text-white">
        <h3 class="text-sm font-semibold">{{ college.name }}</h3>
        <p class="mt-0.5 truncate text-[10px] text-white/75">{{ college.englishName }}</p>
      </div>
    </div>

    <div class="p-3.5">
      <p v-if="!compact" class="line-clamp-2 text-[11px] leading-5 text-slate-500">{{ college.summary }}</p>
      <div class="mt-2.5 flex flex-wrap gap-1.5">
        <span
          v-for="feature in college.features.slice(0, compact ? 2 : 3)"
          :key="feature.name"
          class="rounded-md bg-slate-50 px-1.5 py-0.5 text-[9px] text-slate-500"
        >
          {{ feature.name }}
        </span>
      </div>
      <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
        <span class="inline-flex items-center gap-1 text-[10px] text-slate-500">
          <BookOpenText :size="12" :class="accentClass[college.accent].split(' ')[0]" />
          模拟专业 {{ majorCount }} 个
        </span>
        <span class="text-[10px] font-medium text-primary">查看学院</span>
      </div>
    </div>
  </RouterLink>
</template>
