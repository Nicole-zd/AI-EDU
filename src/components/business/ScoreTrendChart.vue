<script setup lang="ts">
import { computed } from 'vue'
import { TrendingUp } from '@lucide/vue'
import type { AdmissionHistoryPoint } from '@/types/admission'

const props = defineProps<{
  points: AdmissionHistoryPoint[]
  metric: 'score' | 'rank'
}>()

const width = 320
const height = 120
const paddingX = 20
const paddingY = 16

const values = computed(() =>
  props.points.map((point) =>
    props.metric === 'score' ? point.minimum_score : point.minimum_rank,
  ),
)

const minValue = computed(() => Math.min(...values.value))
const maxValue = computed(() => Math.max(...values.value))

const coordinates = computed(() => {
  const count = props.points.length
  const spanX = width - paddingX * 2
  const spanY = height - paddingY * 2
  const spanValue = maxValue.value - minValue.value || 1

  return props.points.map((point, index) => {
    const value = values.value[index]
    return {
      x: paddingX + (count === 1 ? spanX / 2 : (index / (count - 1)) * spanX),
      y: paddingY + (1 - (value - minValue.value) / spanValue) * spanY,
      value,
      year: point.academic_year,
    }
  })
})

const polyline = computed(() =>
  coordinates.value.map((point) => `${point.x},${point.y}`).join(' '),
)

function shortValue(value: number) {
  return props.metric === 'rank' ? `${(value / 10000).toFixed(1)}万` : String(value)
}
</script>

<template>
  <div>
    <div v-if="points.length" class="rounded-2xl bg-white p-3 shadow-card">
      <div class="flex items-center justify-between">
        <p class="flex items-center gap-1 text-[11px] font-semibold text-slate-800">
          <TrendingUp :size="14" class="text-primary" />
          年度变化
        </p>
        <span class="text-[10px] text-slate-400">{{ metric === 'score' ? '最低分' : '最低位次' }}</span>
      </div>

      <div class="mt-2 overflow-x-auto">
        <svg :viewBox="`0 0 ${width} ${height}`" class="h-32 w-full min-w-[300px]">
          <line
            :x1="paddingX"
            :y1="height - paddingY"
            :x2="width - paddingX"
            :y2="height - paddingY"
            stroke="#E2E8F0"
            stroke-width="1"
          />
          <polyline
            :points="polyline"
            fill="none"
            stroke="#3479E8"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <g v-for="point in coordinates" :key="point.year">
            <circle :cx="point.x" :cy="point.y" r="4" fill="#fff" stroke="#3479E8" stroke-width="2" />
            <text :x="point.x" :y="point.y - 10" text-anchor="middle" font-size="10" fill="#3479E8">
              {{ shortValue(point.value) }}
            </text>
            <text :x="point.x" :y="height - 2" text-anchor="middle" font-size="9" fill="#94A3B8">
              {{ point.year }}
            </text>
          </g>
        </svg>
      </div>
      <p class="mt-1 text-[10px] text-slate-400">
        仅展示当前精确组合下实际存在的年份，缺失年份不补造数据。
      </p>
    </div>

    <div v-else class="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-center">
      <TrendingUp class="mx-auto h-8 w-8 text-slate-300" />
      <p class="mt-2 text-[11px] font-medium text-slate-600">暂无可绘制的趋势数据</p>
      <p class="mt-1 text-[10px] text-slate-400">请精确选择专业、省份、科类和批次后查看。</p>
    </div>
  </div>
</template>
