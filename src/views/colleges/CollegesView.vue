<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Search, X, Building2, RotateCcw } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import CollegeCard from '@/components/business/CollegeCard.vue'
import { COLLEGES, getCollegeCategories } from '@/data/colleges'

const route = useRoute()
const keyword = ref('')
const activeCategory = ref('全部')
const categories = ['全部', ...getCollegeCategories()]
const categoryText = categories.filter((category) => category !== '全部').join('、')

const topicNotice = computed(() => {
  const value = route.query.topic
  return typeof value === 'string' && value ? `你从首页专题「${value}」进入学院中心，以下学院为模拟数据。` : ''
})

const filteredColleges = computed(() => {
  const text = keyword.value.trim().toLowerCase()
  return COLLEGES.filter((college) => {
    const matchCategory = activeCategory.value === '全部' || college.category === activeCategory.value
    if (!matchCategory) return false
    if (!text) return true
    const searchable = [
      college.name,
      college.englishName,
      college.summary,
      college.category,
      ...college.features.map((feature) => `${feature.name} ${feature.description}`),
      ...college.tags,
    ]
      .join(' ')
      .toLowerCase()
    return searchable.includes(text)
  })
})

function resetFilters() {
  keyword.value = ''
  activeCategory.value = '全部'
}
</script>

<template>
  <div>
    <section class="px-4 pt-3">
      <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
        <div class="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-white/10" />
        <div class="relative">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px]">
            <Building2 :size="12" />
            学院中心 · 模拟数据
          </span>
          <h1 class="mt-4 text-2xl font-semibold">探索学院，找到你的学术坐标</h1>
          <p class="mt-2 max-w-[520px] text-xs leading-5 text-white/80">
            {{ COLLEGES.length }} 个模拟学院覆盖{{ categoryText }}方向，每个学院均关联下属专业。
          </p>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
      <p v-if="topicNotice" class="mt-2 rounded-xl bg-blue-50 px-3 py-2 text-[11px] text-primary">
        {{ topicNotice }}
      </p>
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-3.5 shadow-card">
        <div class="flex gap-2">
          <div class="relative min-w-0 flex-1">
            <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="keyword"
              type="search"
              placeholder="搜索学院名称、方向或特色"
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
            class="shrink-0 rounded-xl bg-primary px-3.5 text-xs font-medium text-white transition active:scale-95"
            @click="resetFilters"
          >
            重置
          </button>
        </div>

        <div class="mt-3 flex flex-wrap gap-1.5">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="rounded-full px-3 py-1.5 text-[10px] font-medium transition active:scale-95"
            :class="activeCategory === category ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'"
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <section class="mt-6 px-4">
      <SectionHeading
        title="学院列表"
        :subtitle="`当前展示 ${filteredColleges.length} / ${COLLEGES.length} 个模拟学院`"
      />

      <div v-if="filteredColleges.length" class="mt-3 grid gap-3 md:grid-cols-2">
        <CollegeCard v-for="college in filteredColleges" :key="college.id" :college="college" />
      </div>

      <div v-else class="mt-3 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Search :size="22" />
        </div>
        <h3 class="mt-3 text-sm font-semibold text-slate-700">没有找到匹配的学院</h3>
        <p class="mt-1.5 text-[11px] text-slate-400">试试更换关键词，或清除分类筛选条件。</p>
        <button
          type="button"
          class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-[11px] font-medium text-white"
          @click="resetFilters"
        >
          <RotateCcw :size="13" />
          重置筛选
        </button>
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center text-[10px] text-slate-400">
      学院名称、简介、师资与专业数量均为模拟演示内容。
    </footer>
  </div>
</template>
