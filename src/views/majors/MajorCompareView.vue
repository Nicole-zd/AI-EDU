<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, ArrowRight, Building2, GraduationCap, Plus, Trash2, X } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { getCollegeName } from '@/data/colleges'
import { getMajorById } from '@/data/majors'
import { MAX_COMPARE_ITEMS, useCompareStore } from '@/stores/compare'
import type { MajorRecord } from '@/types'

const compare = useCompareStore()

const selectedMajors = computed<MajorRecord[]>(() =>
  compare.ids
    .map((id) => getMajorById(id))
    .filter((major): major is MajorRecord => Boolean(major)),
)

const gridStyle = computed(() => ({
  gridTemplateColumns: `88px repeat(${selectedMajors.value.length}, minmax(168px, 1fr))`,
  minWidth: `${88 + selectedMajors.value.length * 168}px`,
}))

const rows = [
  { label: '专业名称', value: (major: MajorRecord) => major.name },
  { label: '所属学院', value: (major: MajorRecord) => getCollegeName(major.college_id) },
  { label: '专业类别', value: (major: MajorRecord) => major.category },
  { label: '学制', value: (major: MajorRecord) => major.duration },
  { label: '学位', value: (major: MajorRecord) => major.degree },
  { label: '培养目标', value: (major: MajorRecord) => major.training_goal },
  { label: '核心课程', value: (major: MajorRecord) => major.courses.join('、') },
  { label: '实践教学', value: (major: MajorRecord) => major.practical_training.join('、') },
  { label: '就业方向', value: (major: MajorRecord) => major.employment_directions.join('、') },
  { label: '培养特色', value: (major: MajorRecord) => major.training_features.join('、') },
]
</script>

<template>
  <div>
    <section class="px-4 pt-3">
      <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
        <div class="absolute -right-12 -top-14 h-36 w-36 rounded-full bg-white/10" />
        <div class="relative">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px]">
            <Building2 :size="12" />
            专业对比 · 最多 {{ MAX_COMPARE_ITEMS }} 个
          </span>
          <h1 class="mt-4 text-2xl font-semibold">把选择放在一起看</h1>
          <p class="mt-2 max-w-[520px] text-xs leading-5 text-white/80">
            所有对比内容均来自统一专业数据。移动端可左右滑动查看不同专业，页面本身不会横向溢出。
          </p>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <div v-if="selectedMajors.length">
      <section class="mt-5 px-4">
        <div class="flex items-center justify-between gap-2">
          <div>
            <h2 class="section-title">已选择 {{ selectedMajors.length }} 个专业</h2>
            <p class="section-subtitle">相同字段纵向对齐，可移除后继续添加</p>
          </div>
          <button
            type="button"
            class="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-[10px] text-slate-500"
            @click="compare.clear()"
          >
            <Trash2 :size="12" />
            清空
          </button>
        </div>
        <RouterLink
          to="/majors"
          class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-2 text-[11px] font-medium text-primary"
        >
          <Plus :size="13" />
          继续添加专业
        </RouterLink>
      </section>

      <section class="mt-4 px-4">
        <div class="overflow-x-auto rounded-2xl bg-white shadow-card">
          <div :style="gridStyle" class="grid bg-white">
            <div class="sticky left-0 z-10 border-b border-slate-100 bg-white p-3 text-[10px] font-semibold text-slate-400">
              对比维度
            </div>
            <div
              v-for="major in selectedMajors"
              :key="`head-${major.id}`"
              class="border-b border-l border-slate-100 p-3"
            >
              <div class="relative h-20 overflow-hidden rounded-xl">
                <SmartImage :src="major.image" :alt="`${major.name}配图`" />
                <button
                  type="button"
                  class="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-slate-500"
                  :aria-label="`移除${major.name}`"
                  @click="compare.remove(major.id)"
                >
                  <X :size="12" />
                </button>
              </div>
              <p class="mt-2 text-xs font-semibold text-slate-900">{{ major.name }}</p>
              <RouterLink
                :to="`/majors/${major.id}`"
                class="mt-1.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-primary"
              >
                查看详情
                <ArrowRight :size="11" />
              </RouterLink>
            </div>

            <template v-for="row in rows" :key="row.label">
              <div class="sticky left-0 z-10 border-b border-slate-100 bg-slate-50 p-3 text-[10px] font-semibold text-slate-500">
                {{ row.label }}
              </div>
              <div
                v-for="major in selectedMajors"
                :key="`${row.label}-${major.id}`"
                class="border-b border-l border-slate-100 p-3 text-[11px] leading-5 text-slate-600"
              >
                {{ row.value(major) }}
              </div>
            </template>
          </div>
        </div>
        <p class="mt-2 text-center text-[10px] text-slate-400">左右滑动查看完整对比内容</p>
      </section>
    </div>

    <div v-else class="px-4">
      <div class="mt-6 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <GraduationCap :size="22" />
        </div>
        <h2 class="mt-3 text-sm font-semibold text-slate-700">还没有选择专业</h2>
        <p class="mt-1.5 text-[11px] text-slate-400">请先在专业探索页选择 1 至 {{ MAX_COMPARE_ITEMS }} 个专业。</p>
        <RouterLink
          to="/majors"
          class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-medium text-white"
        >
          <ArrowRight :size="13" />
          去选择专业
        </RouterLink>
      </div>
    </div>

    <footer class="px-4 pb-8 pt-8 text-center">
      <RouterLink to="/majors" class="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
        <ArrowLeft :size="12" />
        返回专业探索
      </RouterLink>
      <p class="mt-3 text-[10px] leading-4 text-slate-400">
        对比数据均为模拟内容，不包含就业率、薪资或考研率等未提供的指标。
      </p>
    </footer>
  </div>
</template>
