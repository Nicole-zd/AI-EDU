<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { RotateCcw, Search, SlidersHorizontal } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import AdmissionPageHero from '@/components/business/AdmissionPageHero.vue'
import AdmissionAiConsult from '@/components/business/AdmissionAiConsult.vue'
import ScoreTrendChart from '@/components/business/ScoreTrendChart.vue'
import {
  getAdmissionScores,
  getAvailableAdmissionFilters,
  getMajorAdmissionHistory,
} from '@/composables/useAdmissionQuery'
import { getCollegeName } from '@/data/colleges'
import { getMajorById } from '@/data/majors'
import type { AdmissionScoreFilters } from '@/types/admission'

const route = useRoute()
const options = getAvailableAdmissionFilters()

function queryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

function emptyFilters(): AdmissionScoreFilters {
  return {
    academic_year: '',
    province: '',
    subject_type: '',
    admission_batch: '',
    major_id: '',
    keyword: '',
    sort: 'default',
  }
}

const draft = reactive<AdmissionScoreFilters>(emptyFilters())
const applied = ref<AdmissionScoreFilters>(emptyFilters())
const metric = ref<'score' | 'rank'>('score')

watch(
  () => route.query,
  (query) => {
    const next = {
      academic_year: queryString(query.year),
      province: queryString(query.province),
      subject_type: queryString(query.subject),
      admission_batch: queryString(query.batch),
      major_id: queryString(query.major),
      keyword: queryString(query.keyword),
      sort: 'default' as const,
    }
    Object.assign(draft, next)
    applied.value = { ...next }
  },
  { immediate: true },
)

const results = computed(() => getAdmissionScores(applied.value))

const trendPoints = computed(() => {
  const filters = applied.value
  if (!filters.major_id || !filters.province || !filters.subject_type || !filters.admission_batch) return []
  return getMajorAdmissionHistory(filters.major_id, {
    province: filters.province,
    subject_type: filters.subject_type,
    admission_batch: filters.admission_batch,
  })
})

const trendReady = computed(
  () => Boolean(applied.value.major_id && applied.value.province && applied.value.subject_type && applied.value.admission_batch),
)

const activeConditions = computed(() => {
  const filters = applied.value
  return [
    { label: '年份', value: filters.academic_year },
    { label: '省份', value: filters.province },
    { label: '科类', value: filters.subject_type },
    { label: '批次', value: filters.admission_batch },
    { label: '专业', value: getMajorById(filters.major_id ?? '')?.name ?? filters.major_id },
    { label: '关键词', value: filters.keyword },
  ].filter((item) => Boolean(item.value))
})

function submitQuery() {
  applied.value = { ...draft }
}

function resetQuery() {
  const next = emptyFilters()
  Object.assign(draft, next)
  applied.value = { ...next }
}

function majorName(id: string) {
  return getMajorById(id)?.name ?? '未知专业'
}

function majorCollege(id: string) {
  return getCollegeName(getMajorById(id)?.college_id ?? '')
}

function aiFilters() {
  const filters = applied.value
  const q = `请分析${filters.academic_year || '未指定年份'}年${filters.province || '未指定省份'}${filters.subject_type || ''}${filters.admission_batch || ''}${filters.major_id ? majorName(filters.major_id) : ''}的模拟录取数据`
  const extra = Object.fromEntries(
    Object.entries(filters)
      .filter(([, value]) => Boolean(value))
      .map(([key, value]) => [key, String(value)]),
  )
  return { q, filters: extra }
}
</script>

<template>
  <div>
    <AdmissionPageHero
      eyebrow="历年录取查询 · 模拟数据"
      title="用条件查询，而不是凭印象判断"
      description="按年份、省份、科类、批次和专业查询模拟录取记录。不同维度的数据分别保存，不存在的组合不会返回其他年份数据。"
    >
      <div class="flex flex-wrap gap-2 text-[10px]">
        <span class="rounded-full bg-white/16 px-2.5 py-1">120 条模拟录取记录</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">2024 - 2026</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">支持年度对照</span>
      </div>
      <div class="mt-3 flex flex-wrap gap-2">
        <RouterLink to="/admission" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">招生政策</RouterLink>
        <RouterLink to="/admission/plans" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">招生计划</RouterLink>
      </div>
    </AdmissionPageHero>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-3.5 shadow-card">
        <p class="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
          <SlidersHorizontal :size="13" class="text-primary" />
          录取查询条件
        </p>
        <div class="mt-3 grid grid-cols-2 gap-2">
          <label>
            <span class="text-[10px] text-slate-400">录取年份</span>
            <select v-model="draft.academic_year" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="">全部年份</option>
              <option v-for="year in options.years" :key="year" :value="year">{{ year }} 年</option>
            </select>
          </label>
          <label>
            <span class="text-[10px] text-slate-400">招生省份</span>
            <select v-model="draft.province" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="">全部省份</option>
              <option v-for="province in options.provinces" :key="province" :value="province">{{ province }}</option>
            </select>
          </label>
          <label>
            <span class="text-[10px] text-slate-400">科类</span>
            <select v-model="draft.subject_type" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="">全部科类</option>
              <option v-for="type in options.subjectTypes" :key="type" :value="type">{{ type }}</option>
            </select>
          </label>
          <label>
            <span class="text-[10px] text-slate-400">招生批次</span>
            <select v-model="draft.admission_batch" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="">全部批次</option>
              <option v-for="batch in options.batches" :key="batch" :value="batch">{{ batch }}</option>
            </select>
          </label>
          <label class="col-span-2">
            <span class="text-[10px] text-slate-400">专业</span>
            <select v-model="draft.major_id" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="">全部专业</option>
              <option v-for="major in options.majors" :key="major.id" :value="major.id">
                {{ major.name }} · {{ major.college }}
              </option>
            </select>
          </label>
          <label>
            <span class="text-[10px] text-slate-400">排序</span>
            <select v-model="draft.sort" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="default">默认排序</option>
              <option value="score_desc">最低分降序</option>
              <option value="rank_asc">最低位次升序</option>
            </select>
          </label>
          <label>
            <span class="text-[10px] text-slate-400">关键词</span>
            <div class="relative mt-1">
              <Search class="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                v-model="draft.keyword"
                type="search"
                placeholder="专业名称"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-2 text-[11px] outline-none focus:border-primary"
              />
            </div>
          </label>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2">
          <button type="button" class="rounded-xl bg-primary py-2.5 text-xs font-medium text-white" @click="submitQuery">
            查询
          </button>
          <button
            type="button"
            class="inline-flex items-center justify-center gap-1 rounded-xl bg-slate-100 py-2.5 text-xs text-slate-600"
            @click="resetQuery"
          >
            <RotateCcw :size="13" />
            重置
          </button>
        </div>
      </div>
    </section>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-blue-50 p-3">
        <p class="text-[10px] font-medium text-primary">当前查询条件</p>
        <div v-if="activeConditions.length" class="mt-2 flex flex-wrap gap-1.5">
          <span v-for="item in activeConditions" :key="item.label" class="rounded-full bg-white px-2 py-1 text-[10px] text-slate-600">
            {{ item.label }}：{{ item.value }}
          </span>
        </div>
        <p v-else class="mt-1 text-[10px] text-slate-500">未设置条件，展示全部模拟录取记录。</p>
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading title="年度变化对照" subtitle="仅在同一专业、省份、科类、批次组合下计算" />
      <div class="mt-3 grid gap-2 grid-cols-2">
        <button
          type="button"
          class="rounded-xl py-2 text-[11px] font-medium"
          :class="metric === 'score' ? 'bg-primary text-white' : 'bg-white text-slate-500 shadow-card'"
          @click="metric = 'score'"
        >
          最低分
        </button>
        <button
          type="button"
          class="rounded-xl py-2 text-[11px] font-medium"
          :class="metric === 'rank' ? 'bg-primary text-white' : 'bg-white text-slate-500 shadow-card'"
          @click="metric = 'rank'"
        >
          最低位次
        </button>
      </div>
      <p v-if="!trendReady" class="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-[10px] leading-4 text-amber-700">
        请同时选择专业、省份、科类和批次后查看趋势。趋势不受年份筛选影响，展示该精确组合下实际存在的年份。
      </p>
      <div class="mt-3">
        <ScoreTrendChart :points="trendPoints" :metric="metric" />
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading title="录取结果" :subtitle="`共找到 ${results.length} 条模拟录取记录`" />

      <div v-if="results.length" class="mt-3">
        <div class="space-y-2.5 md:hidden">
          <article v-for="score in results" :key="score.id" class="rounded-2xl bg-white p-3.5 shadow-card">
            <div class="flex items-center justify-between">
              <RouterLink :to="`/majors/${score.major_id}`" class="text-sm font-semibold text-primary">
                {{ majorName(score.major_id) }}
              </RouterLink>
              <span class="text-sm font-semibold text-accent">{{ score.minimum_score }} 分</span>
            </div>
            <p class="mt-1 text-[10px] text-slate-400">{{ majorCollege(score.major_id) }}</p>
            <div class="mt-2 grid grid-cols-2 gap-1.5 text-[10px] text-slate-500">
              <p>{{ score.academic_year }} 年 · {{ score.province }}</p>
              <p>{{ score.subject_type }} · {{ score.admission_batch }}</p>
              <p>最低位次 {{ score.minimum_rank }}</p>
              <p>计划 {{ score.planned_count }} 人</p>
              <p v-if="score.admitted_count !== undefined">实际录取 {{ score.admitted_count }} 人</p>
            </div>
            <p class="mt-2 text-[9px] text-amber-600">{{ score.source }}</p>
          </article>
        </div>

        <div class="mt-3 hidden overflow-x-auto rounded-2xl bg-white shadow-card md:block">
          <table class="w-full min-w-[760px] text-left text-[11px]">
            <thead class="bg-slate-50 text-slate-500">
              <tr>
                <th class="px-3 py-2.5">专业</th>
                <th class="px-3 py-2.5">年份</th>
                <th class="px-3 py-2.5">省份</th>
                <th class="px-3 py-2.5">科类 / 批次</th>
                <th class="px-3 py-2.5">最低分</th>
                <th class="px-3 py-2.5">最低位次</th>
                <th class="px-3 py-2.5">计划 / 实际</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="score in results" :key="score.id">
                <td class="px-3 py-2.5">
                  <RouterLink :to="`/majors/${score.major_id}`" class="font-medium text-primary">
                    {{ majorName(score.major_id) }}
                  </RouterLink>
                  <p class="mt-0.5 text-[9px] text-slate-400">{{ majorCollege(score.major_id) }}</p>
                </td>
                <td class="px-3 py-2.5">{{ score.academic_year }}</td>
                <td class="px-3 py-2.5">{{ score.province }}</td>
                <td class="px-3 py-2.5">{{ score.subject_type }} / {{ score.admission_batch }}</td>
                <td class="px-3 py-2.5 font-semibold text-accent">{{ score.minimum_score }}</td>
                <td class="px-3 py-2.5">{{ score.minimum_rank }}</td>
                <td class="px-3 py-2.5">
                  {{ score.planned_count }} / {{ score.admitted_count ?? '未提供' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else class="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <Search class="mx-auto h-9 w-9 text-slate-300" />
        <h3 class="mt-3 text-sm font-semibold text-slate-700">该组合暂无模拟录取数据</h3>
        <p class="mt-1.5 text-[11px] text-slate-400">不会自动返回其他年份、省份、科类或批次的数据。</p>
        <button type="button" class="mt-4 rounded-full bg-primary px-4 py-2 text-[11px] text-white" @click="resetQuery">
          重置查询
        </button>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-white p-4 shadow-card">
        <h2 class="section-title">数据口径说明</h2>
        <ul class="mt-2 space-y-1.5 text-[11px] leading-5 text-slate-500">
          <li>· 最低分与最低位次只对应同一年、省份、科类、批次、专业的单条模拟记录。</li>
          <li>· 不跨省份、科类或批次合并计算最低分。</li>
          <li>· 计划人数与实际录取人数为独立字段，未提供实际录取人数时显示“未提供”。</li>
          <li>· 历史年份数据不会自动顺延为新年度数据。</li>
        </ul>
      </div>
    </section>

    <section class="mt-7 px-4">
      <AdmissionAiConsult :question="aiFilters().q" :filters="aiFilters().filters" />
    </section>

    <footer class="px-4 pb-8 pt-8 text-center text-[10px] text-slate-400">
      所有录取数据均为模拟演示内容，不代表任何真实高校录取结果。
    </footer>
  </div>
</template>
