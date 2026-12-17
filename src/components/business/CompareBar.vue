<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Layers, Trash2, X } from '@lucide/vue'
import { getMajorById } from '@/data/majors'
import { MAX_COMPARE_ITEMS, useCompareStore } from '@/stores/compare'
import type { MajorRecord } from '@/types'

const compare = useCompareStore()

const selectedMajors = computed<MajorRecord[]>(() =>
  compare.ids
    .map((id) => getMajorById(id))
    .filter((major): major is MajorRecord => Boolean(major)),
)
</script>

<template>
  <div
    v-if="compare.count > 0"
    class="fixed bottom-[68px] left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 px-3 md:bottom-[76px] md:max-w-[720px] lg:max-w-[860px]"
  >
    <div class="rounded-2xl border border-blue-100 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(52,121,232,0.12)] backdrop-blur">
      <div class="flex items-center justify-between gap-2">
        <p class="flex items-center gap-1.5 text-[11px] font-semibold text-slate-800">
          <Layers :size="14" class="text-primary" />
          专业对比
          <span class="rounded-full bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary">
            {{ compare.count }}/{{ MAX_COMPARE_ITEMS }}
          </span>
        </p>
        <button
          type="button"
          class="flex items-center gap-1 text-[10px] text-slate-400"
          @click="compare.clear()"
        >
          <Trash2 :size="12" />
          清空
        </button>
      </div>

      <div class="mt-2 flex flex-wrap gap-1.5">
        <span
          v-for="major in selectedMajors"
          :key="major.id"
          class="inline-flex max-w-[140px] items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[10px] text-slate-600"
        >
          <span class="truncate">{{ major.name }}</span>
          <button
            type="button"
            class="shrink-0 text-slate-400 hover:text-slate-700"
            :aria-label="`移除${major.name}`"
            @click="compare.remove(major.id)"
          >
            <X :size="11" />
          </button>
        </span>
      </div>

      <RouterLink
        to="/major-compare"
        class="mt-2.5 flex items-center justify-center gap-1.5 rounded-xl bg-primary py-2.5 text-[11px] font-semibold text-white"
      >
        开始对比
        <ArrowRight :size="13" />
      </RouterLink>
    </div>
  </div>
</template>
