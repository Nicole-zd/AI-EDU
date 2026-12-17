<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Compass, RotateCcw, Search, SlidersHorizontal, X } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import MajorCard from '@/components/business/MajorCard.vue'
import CompareBar from '@/components/business/CompareBar.vue'
import { COLLEGES, getCollegeName } from '@/data/colleges'
import { MAJORS, getMajorById, getMajorCategories } from '@/data/majors'

const route = useRoute()

function queryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

const keyword = ref(queryString(route.query.keyword))
const selectedCategory = ref(queryString(route.query.category) || '全部专业')
const selectedCollege = ref(queryString(route.query.college) || '全部学院')
const sortMode = ref<'default' | 'name'>('default')

const categories = ['全部专业', ...getMajorCategories().map((item) => item.label)]
const collegeOptions = ['全部学院', ...COLLEGES.map((college) => college.name)]

const linkedMajor = computed(() => getMajorById(queryString(route.query.major)))

const filteredMajors = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  const collegeName = selectedCollege.value === '全部学院' ? '' : selectedCollege.value

  const result = MAJORS.filter((major) => {
    if (selectedCategory.value !== '全部专业' && major.category !== selectedCategory.value) return false
    if (collegeName && getCollegeName(major.college_id) !== collegeName) return false
    if (!text) return true

    const searchable = [
      major.name,
      getCollegeName(major.college_id),
      major.category,
      major.summary,
      major.introduction,
      major.training_goal,
      ...major.tags,
      ...major.courses,
      ...major.employment_directions,
    ]
      .join(' ')
      .toLowerCase()
    return searchable.includes(text)
  })

  return sortMode.value === 'name'
    ? [...result].sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'))
    : result
})

function resetFilters() {
  keyword.value = ''
  selectedCategory.value = '全部专业'
  selectedCollege.value = '全部学院'
  sortMode.value = 'default'
}
</script>

<template>
  <div>
    <section class="px-4 pt-3">
      <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
        <div class="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/10" />
        <div class="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-secondary/25 blur-2xl" />
        <div class="relative">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px]">
            <Compass :size="12" />
            专业探索中心 · 模拟数据
          </span>
          <h1 class="mt-4 text-2xl font-semibold">探索专业，找到适合你的方向</h1>
          <p class="mt-2 max-w-[520px] text-xs leading-5 text-white/80">
            按名称、学院、类别或课程关键词检索模拟专业，最多选择 3 个专业进行对比。
          </p>
          <div class="mt-4 flex flex-wrap gap-2 text-[10px]">
            <span class="rounded-full bg-white/16 px-2.5 py-1">{{ MAJORS.length }} 个模拟专业</span>
            <span class="rounded-full bg-white/16 px-2.5 py-1">{{ COLLEGES.length }} 个学院</span>
            <span class="rounded-full bg-white/16 px-2.5 py-1">{{ getMajorCategories().length }} 类专业</span>
          </div>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
      <div v-if="linkedMajor" class="mt-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] text-primary">
        已带入专业「{{ linkedMajor.name }}」。
        <RouterLink :to="`/majors/${linkedMajor.id}`" class="inline-flex items-center font-semibold">
          查看详情
          <ArrowRight :size="12" />
        </RouterLink>
      </div>
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-3.5 shadow-card">
        <div class="flex items-center gap-2">
          <div class="relative min-w-0 flex-1">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="keyword"
              type="search"
              placeholder="搜索专业名称、学院、课程或关键词"
              class="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-primary"
            />
            <button
              v-if="keyword"
              type="button"
              class="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400"
              aria-label="清空搜索"
              @click="keyword = ''"
            >
              <X :size="14" />
            </button>
          </div>
          <button
            type="button"
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white"
            aria-label="重置筛选"
            @click="resetFilters"
          >
            <RotateCcw :size="16" />
          </button>
        </div>

        <div class="mt-3 flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
          <SlidersHorizontal :size="12" />
          专业分类
        </div>
        <div class="mt-2 flex gap-1.5 overflow-x-auto pb-1">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="shrink-0 rounded-full px-3 py-1.5 text-[10px] font-medium transition active:scale-95"
            :class="selectedCategory === category ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-2">
          <label class="block">
            <span class="text-[10px] text-slate-400">所属学院</span>
            <select
              v-model="selectedCollege"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px] text-slate-600 outline-none focus:border-primary"
            >
              <option v-for="college in collegeOptions" :key="college" :value="college">{{ college }}</option>
            </select>
          </label>
          <label class="block">
            <span class="text-[10px] text-slate-400">排序方式</span>
            <select
              v-model="sortMode"
              class="mt-1 w-full rounded-xl border border-slate-200 bg-white px-2 py-2 text-[11px] text-slate-600 outline-none focus:border-primary"
            >
              <option value="default">默认排序</option>
              <option value="name">按名称排序</option>
            </select>
          </label>
        </div>
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading
        title="专业列表"
        :subtitle="`当前展示 ${filteredMajors.length} / ${MAJORS.length} 个模拟专业`"
      />

      <div v-if="filteredMajors.length" class="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <MajorCard v-for="major in filteredMajors" :key="major.id" :major="major" />
      </div>

      <div v-else class="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Search :size="22" />
        </div>
        <h3 class="mt-3 text-sm font-semibold text-slate-700">没有找到匹配的专业</h3>
        <p class="mt-1.5 text-[11px] text-slate-400">试试更换关键词、分类或学院筛选条件。</p>
        <button
          type="button"
          class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-medium text-white"
          @click="resetFilters"
        >
          <RotateCcw :size="13" />
          清空筛选条件
        </button>
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center text-[10px] text-slate-400">
      专业名称、课程、实践与就业方向均为模拟演示内容。
    </footer>

    <CompareBar />
  </div>
</template>
