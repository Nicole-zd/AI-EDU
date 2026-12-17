<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, FileText, RotateCcw, Search, X } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import AdmissionPageHero from '@/components/business/AdmissionPageHero.vue'
import PolicyDetailModal from '@/components/business/PolicyDetailModal.vue'
import AdmissionAiConsult from '@/components/business/AdmissionAiConsult.vue'
import { getAdmissionPolicies, getAvailableAdmissionFilters } from '@/composables/useAdmissionQuery'
import type { AdmissionPolicy } from '@/types/admission'

const route = useRoute()
const router = useRouter()
const options = getAvailableAdmissionFilters()

function queryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

const keyword = ref(queryString(route.query.keyword))
const category = ref(queryString(route.query.category))
const academicYear = ref(queryString(route.query.year))
const selectedPolicy = ref<AdmissionPolicy | null>(null)

const policies = computed(() =>
  getAdmissionPolicies({
    keyword: keyword.value,
    category: category.value,
    academic_year: academicYear.value,
  }),
)

function resetFilters() {
  keyword.value = ''
  category.value = ''
  academicYear.value = ''
}

watchEffect(() => {
  if (route.path === '/admissions' && route.query.tab === 'history') {
    router.replace('/admission/scores')
  }
})
</script>

<template>
  <div>
    <AdmissionPageHero
      eyebrow="招生政策中心 · 模拟数据"
      title="把招生信息，讲得更清楚"
      description="按分类、年份和关键词检索模拟政策记录。所有内容均为虚构演示资料，不是真实高校或主管部门发布的正式文件。"
    >
      <div class="flex flex-wrap gap-2 text-[10px]">
        <span class="rounded-full bg-white/16 px-2.5 py-1">12 篇模拟政策</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">6 类政策信息</span>
        <span class="rounded-full bg-white/16 px-2.5 py-1">2024 - 2026</span>
      </div>
      <div class="mt-3 flex flex-wrap gap-2">
        <RouterLink to="/admission/plans" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">
          招生计划查询
        </RouterLink>
        <RouterLink to="/admission/scores" class="rounded-full bg-white/15 px-3 py-1.5 text-[10px]">
          历年录取查询
        </RouterLink>
      </div>
    </AdmissionPageHero>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-3.5 shadow-card">
        <div class="relative">
          <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            v-model="keyword"
            type="search"
            placeholder="搜索政策标题或正文关键词"
            class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-xs outline-none focus:border-primary"
          />
          <button
            v-if="keyword"
            type="button"
            class="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center text-slate-400"
            aria-label="清空关键词"
            @click="keyword = ''"
          >
            <X :size="14" />
          </button>
        </div>

        <div class="mt-3 flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            class="shrink-0 rounded-full px-3 py-1.5 text-[10px] font-medium"
            :class="!category ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'"
            @click="category = ''"
          >
            全部分类
          </button>
          <button
            v-for="item in options.policyCategories"
            :key="item"
            type="button"
            class="shrink-0 rounded-full px-3 py-1.5 text-[10px] font-medium"
            :class="category === item ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'"
            @click="category = item"
          >
            {{ item }}
          </button>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2">
          <label>
            <span class="text-[10px] text-slate-400">适用年份</span>
            <select
              v-model="academicYear"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px] outline-none focus:border-primary"
            >
              <option value="">全部年份</option>
              <option v-for="year in options.years" :key="year" :value="year">{{ year }} 年</option>
            </select>
          </label>
          <div class="flex items-end">
            <button
              type="button"
              class="flex w-full items-center justify-center gap-1 rounded-xl bg-slate-100 py-2 text-[11px] text-slate-600"
              @click="resetFilters"
            >
              <RotateCcw :size="13" />
              重置
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading title="政策列表" :subtitle="`当前展示 ${policies.length} / 12 篇模拟政策`" />

      <div v-if="policies.length" class="mt-3 grid gap-3 md:grid-cols-2">
        <article
          v-for="policy in policies"
          :key="policy.id"
          class="rounded-2xl bg-white p-4 shadow-card transition active:scale-[0.99]"
        >
          <div class="flex items-center gap-1.5">
            <span class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary">{{ policy.category }}</span>
            <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] text-amber-600">模拟</span>
            <span class="ml-auto text-[9px] text-slate-400">{{ policy.academic_year }} 年</span>
          </div>
          <h3 class="mt-2 text-sm font-semibold text-slate-900">{{ policy.title }}</h3>
          <p class="mt-1.5 line-clamp-2 text-[11px] leading-5 text-slate-500">{{ policy.summary }}</p>
          <div class="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
            <span class="text-[10px] text-slate-400">发布：{{ policy.effective_date }}</span>
            <button
              type="button"
              class="inline-flex items-center gap-0.5 text-[10px] font-medium text-primary"
              @click="selectedPolicy = policy"
            >
              <FileText :size="12" />
              查看详情
              <ArrowRight :size="12" />
            </button>
          </div>
        </article>
      </div>

      <div v-else class="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <Search class="mx-auto h-9 w-9 text-slate-300" />
        <h3 class="mt-3 text-sm font-semibold text-slate-700">没有找到匹配的政策</h3>
        <p class="mt-1.5 text-[11px] text-slate-400">请调整关键词、分类或年份后重试。</p>
        <button
          type="button"
          class="mt-4 rounded-full bg-primary px-4 py-2 text-[11px] text-white"
          @click="resetFilters"
        >
          重置筛选
        </button>
      </div>
    </section>

    <section class="mt-7 px-4">
      <AdmissionAiConsult
        question="请解释当前招生政策的模拟数据口径"
        :filters="{ keyword, category, year: academicYear }"
      />
    </section>

    <footer class="px-4 pb-8 pt-8 text-center">
      <RouterLink to="/" class="inline-flex items-center gap-1 text-[11px] text-primary">
        返回首页
        <ArrowRight :size="12" />
      </RouterLink>
      <p class="mt-2 text-[10px] text-slate-400">政策内容均为产品演示用模拟资料。</p>
    </footer>

    <PolicyDetailModal :policy="selectedPolicy" @close="selectedPolicy = null" />
  </div>
</template>
