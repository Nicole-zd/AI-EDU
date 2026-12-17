<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { RotateCcw, Search, SlidersHorizontal } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import AdmissionPageHero from '@/components/business/AdmissionPageHero.vue'
import AdmissionAiConsult from '@/components/business/AdmissionAiConsult.vue'
import { getAdmissionPlans, getAvailableAdmissionFilters } from '@/composables/useAdmissionQuery'
import { getCollegeName } from '@/data/colleges'
import { getMajorById } from '@/data/majors'
import type { AdmissionPlanFilters } from '@/types/admission'

const route = useRoute()
const options = getAvailableAdmissionFilters()

function queryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

function emptyFilters(): AdmissionPlanFilters {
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

const draft = reactive<AdmissionPlanFilters>(emptyFilters())
const applied = ref<AdmissionPlanFilters>(emptyFilters())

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

const results = computed(() => getAdmissionPlans(applied.value))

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

function aiFilters() {
  const filters = applied.value
  return {
    q: `请分析${filters.academic_year || '未指定年份'}年${filters.province || '未指定省份'}${filters.subject_type || ''}${filters.admission_batch || ''}的模拟招生计划`,
    module: 'admission-plan',
    ...Object.fromEntries(
      Object.entries(filters)
        .filter(([, value]) => Boolean(value))
        .map(([key, value]) => [key, String(value)]),
    ),
  }
}
</script>

<template>
  <div>
    <AdmissionPageHero
      eyebrow="招生计划查询 · 模拟数据"
      title="看清每一条招生计划"
      description="按年份、省份、科类、批次和专业组合查询模拟招生计划。计划人数与学费均为演示数据，不代表真实招生信息。"
    >
      <div class="flex flex-wrap gap-2 text-[10px]">
        <span class="rounded-full bg-white/16 px-2.5 py-1">60 条模拟计划</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">2024 - 2026</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">6 个模拟省份</span>
      </div>
      <div class="mt-3 flex flex-wrap gap-2">
        <RouterLink to="/admission" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">招生政策</RouterLink>
        <RouterLink to="/admission/scores" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">历年录取</RouterLink>
      </div>
    </AdmissionPageHero>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-3.5 shadow-card">
        <p class="flex items-center gap-1.5 text-[11px] font-semibold text-slate-700">
          <SlidersHorizontal :size="13" class="text-primary" />
          查询条件
        </p>
        <div class="mt-3 grid grid-cols-2 gap-2">
          <label>
            <span class="text-[10px] text-slate-400">招生年份</span>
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
          <label class="col-span-2">
            <span class="text-[10px] text-slate-400">按专业名称搜索</span>
            <div class="relative mt-1">
              <Search class="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                v-model="draft.keyword"
                type="search"
                placeholder="输入专业名称关键词"
                class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-[11px] outline-none focus:border-primary"
              />
            </div>
          </label>
          <label class="col-span-2">
            <span class="text-[10px] text-slate-400">排序</span>
            <select v-model="draft.sort" class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px]">
              <option value="default">默认排序</option>
              <option value="planned_desc">按计划人数降序</option>
            </select>
          </label>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            class="rounded-xl bg-primary py-2.5 text-xs font-medium text-white"
            @click="submitQuery"
          >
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
          <span
            v-for="item in activeConditions"
            :key="item.label"
            class="rounded-full bg-white px-2 py-1 text-[10px] text-slate-600"
          >
            {{ item.label }}：{{ item.value }}
          </span>
        </div>
        <p v-else class="mt-1 text-[10px] text-slate-500">未设置条件，展示全部模拟计划。</p>
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading title="查询结果" :subtitle="`共找到 ${results.length} 条模拟招生计划`" />

      <div v-if="results.length" class="mt-3">
        <div class="space-y-2.5 md:hidden">
          <article v-for="plan in results" :key="plan.id" class="rounded-2xl bg-white p-3.5 shadow-card">
            <div class="flex items-center justify-between">
              <RouterLink :to="`/majors/${plan.major_id}`" class="text-sm font-semibold text-primary">
                {{ majorName(plan.major_id) }}
              </RouterLink>
              <span class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary">{{ plan.planned_count }} 人</span>
            </div>
            <p class="mt-1 text-[10px] text-slate-400">{{ getCollegeName(getMajorById(plan.major_id)?.college_id ?? '') }}</p>
            <div class="mt-2 grid grid-cols-2 gap-1.5 text-[10px] text-slate-500">
              <p>{{ plan.academic_year }} 年 · {{ plan.province }}</p>
              <p>{{ plan.subject_type }} · {{ plan.admission_batch }}</p>
              <p>学制 {{ plan.duration }}</p>
              <p>学费 {{ plan.tuition_fee }} 元/年</p>
            </div>
            <p class="mt-2 text-[9px] text-amber-600">{{ plan.status }} · {{ plan.source }}</p>
          </article>
        </div>

        <div class="mt-3 hidden overflow-x-auto rounded-2xl bg-white shadow-card md:block">
          <table class="w-full min-w-[720px] text-left text-[11px]">
            <thead class="bg-slate-50 text-slate-500">
              <tr>
                <th class="px-3 py-2.5">专业</th>
                <th class="px-3 py-2.5">年份</th>
                <th class="px-3 py-2.5">省份</th>
                <th class="px-3 py-2.5">科类 / 批次</th>
                <th class="px-3 py-2.5">计划 / 学制</th>
                <th class="px-3 py-2.5">学费</th>
                <th class="px-3 py-2.5">状态</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="plan in results" :key="plan.id">
                <td class="px-3 py-2.5">
                  <RouterLink :to="`/majors/${plan.major_id}`" class="font-medium text-primary">
                    {{ majorName(plan.major_id) }}
                  </RouterLink>
                  <p class="mt-0.5 text-[9px] text-slate-400">
                    {{ getCollegeName(getMajorById(plan.major_id)?.college_id ?? '') }}
                  </p>
                </td>
                <td class="px-3 py-2.5">{{ plan.academic_year }}</td>
                <td class="px-3 py-2.5">{{ plan.province }}</td>
                <td class="px-3 py-2.5">{{ plan.subject_type }} / {{ plan.admission_batch }}</td>
                <td class="px-3 py-2.5">{{ plan.planned_count }} 人 / {{ plan.duration }}</td>
                <td class="px-3 py-2.5">{{ plan.tuition_fee }} 元</td>
                <td class="px-3 py-2.5 text-amber-600">{{ plan.status }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else class="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <Search class="mx-auto h-9 w-9 text-slate-300" />
        <h3 class="mt-3 text-sm font-semibold text-slate-700">没有找到匹配的招生计划</h3>
        <p class="mt-1.5 text-[11px] text-slate-400">不同年份、省份、科类与批次的数据独立保存，不会自动回退。</p>
        <button type="button" class="mt-4 rounded-full bg-primary px-4 py-2 text-[11px] text-white" @click="resetQuery">
          重置查询
        </button>
      </div>
    </section>

    <section class="mt-7 px-4">
      <AdmissionAiConsult
        :question="aiFilters().q"
        :filters="Object.fromEntries(Object.entries(aiFilters()).filter(([key]) => key !== 'q'))"
      />
    </section>

    <footer class="px-4 pb-8 pt-8 text-center text-[10px] text-slate-400">
      招生计划人数、学费与状态均为模拟演示数据。
    </footer>
  </div>
</template>
