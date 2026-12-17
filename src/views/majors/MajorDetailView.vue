<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Check,
  Clock,
  FlaskConical,
  GraduationCap,
  Heart,
  Lightbulb,
  Plus,
  Target,
  TrendingUp,
} from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import SmartImage from '@/components/common/SmartImage.vue'
import MajorCard from '@/components/business/MajorCard.vue'
import { getCollegeById } from '@/data/colleges'
import { getMajorById, getRelatedMajors } from '@/data/majors'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'
import { showToast } from '@/composables/useToast'

const route = useRoute()
const router = useRouter()
const favorites = useFavoritesStore()
const compare = useCompareStore()

const majorId = computed(() => {
  const value = route.params.majorId
  return typeof value === 'string' ? value : ''
})
const major = computed(() => getMajorById(majorId.value))
const college = computed(() => (major.value ? getCollegeById(major.value.college_id) : undefined))
const relatedMajors = computed(() => (major.value ? getRelatedMajors(major.value, 3) : []))

const aiQuestions = computed(() => {
  if (!major.value) return []
  return [
    { label: '咨询这个专业', question: `请介绍一下${major.value.name}专业` },
    { label: '这个专业学什么', question: `${major.value.name}专业主要学习哪些课程？` },
    { label: '这个专业适合什么样的学生', question: `什么样的学生适合报考${major.value.name}专业？` },
    { label: '这个专业有哪些就业方向', question: `${major.value.name}专业有哪些典型就业方向？` },
  ]
})

function toggleFavorite() {
  if (!major.value) return
  const added = favorites.toggle(major.value.id)
  showToast(added ? `已收藏「${major.value.name}」` : `已取消收藏「${major.value.name}」`)
}

function toggleCompare() {
  if (!major.value) return
  if (compare.isSelected(major.value.id)) {
    compare.remove(major.value.id)
    showToast(`已从对比栏移除「${major.value.name}」`)
    return
  }
  const result = compare.add(major.value.id)
  showToast(result.message)
}

function askAI(question: string) {
  if (!major.value) return
  router.push({
    path: '/ai',
    query: {
      q: question,
      major: major.value.name,
      majorId: major.value.id,
    },
  })
}

watchEffect(() => {
  document.title = major.value ? `${major.value.name} · 智校AI` : '专业未找到 · 智校AI'
})
</script>

<template>
  <div v-if="major">
    <section class="px-4 pt-3">
      <div class="relative h-[300px] overflow-hidden rounded-[28px] text-white shadow-card md:h-[360px]">
        <div class="absolute inset-0">
          <SmartImage :src="major.image" :alt="`${major.name}专业主视觉`" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-900/50 to-primary/20" />
        <div class="relative flex h-full flex-col justify-between p-5">
          <div class="flex items-start justify-between gap-2">
            <RouterLink
              to="/majors"
              class="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1.5 text-[10px] backdrop-blur"
            >
              <ArrowLeft :size="13" />
              返回专业列表
            </RouterLink>
            <div class="flex gap-2">
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/18 backdrop-blur"
                :aria-label="favorites.isFavorite(major.id) ? '取消收藏' : '收藏专业'"
                @click="toggleFavorite"
              >
                <Heart :size="15" :fill="favorites.isFavorite(major.id) ? 'currentColor' : 'none'" />
              </button>
              <button
                type="button"
                class="flex h-8 w-8 items-center justify-center rounded-full bg-white/18 backdrop-blur"
                :aria-label="compare.isSelected(major.id) ? '移出对比' : '加入对比'"
                @click="toggleCompare"
              >
                <Check v-if="compare.isSelected(major.id)" :size="15" />
                <Plus v-else :size="15" />
              </button>
            </div>
          </div>

          <div>
            <span class="rounded-full bg-white/18 px-2 py-0.5 text-[9px] backdrop-blur">
              {{ major.category }} · 模拟专业
            </span>
            <h1 class="mt-2 text-2xl font-semibold">{{ major.name }}</h1>
            <p class="mt-1 text-[11px] text-white/80">{{ college?.name ?? '未关联学院' }}</p>
            <div class="mt-3 flex flex-wrap gap-1.5 text-[10px]">
              <span class="inline-flex items-center gap-1 rounded-full bg-white/16 px-2 py-1 backdrop-blur">
                <Clock :size="11" />
                {{ major.duration }}
              </span>
              <span class="inline-flex items-center gap-1 rounded-full bg-white/16 px-2 py-1 backdrop-blur">
                <Award :size="11" />
                {{ major.degree }}
              </span>
              <span class="rounded-full bg-white/16 px-2 py-1 backdrop-blur">热度 {{ major.heat }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <section class="mt-5 px-4">
      <div class="rounded-2xl bg-white p-5 shadow-card">
        <SectionHeading title="专业介绍" subtitle="MAJOR PROFILE · 模拟培养方案" />
        <p class="mt-3 text-[13px] leading-7 text-slate-600">{{ major.introduction }}</p>
        <div class="mt-4 grid gap-3 md:grid-cols-2">
          <div class="rounded-xl bg-slate-50 p-3.5">
            <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Lightbulb :size="14" class="text-accent" />
              发展方向
            </p>
            <p class="mt-1.5 text-[11px] leading-5 text-slate-500">{{ major.development_direction }}</p>
          </div>
          <div class="rounded-xl bg-blue-50 p-3.5">
            <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Target :size="14" class="text-primary" />
              培养目标
            </p>
            <p class="mt-1.5 text-[11px] leading-5 text-slate-600">{{ major.training_goal }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="培养特色" subtitle="专业优势与人才培养特点" />
      <div class="mt-3 grid gap-2.5 md:grid-cols-3">
        <div v-for="feature in major.training_features" :key="feature" class="rounded-2xl bg-white p-4 shadow-card">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-secondary">
            <GraduationCap :size="18" />
          </div>
          <p class="mt-3 text-xs font-semibold text-slate-800">{{ feature }}</p>
          <p class="mt-1 text-[10px] leading-4 text-slate-500">模拟培养特色，配套项目化课程与实践任务。</p>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div class="rounded-2xl bg-white p-4 shadow-card">
          <SectionHeading title="核心课程" subtitle="模拟课程体系" />
          <div class="mt-3 flex flex-wrap gap-2">
            <span
              v-for="course in major.courses"
              :key="course"
              class="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-[11px] font-medium text-primary"
            >
              <BookOpen :size="12" />
              {{ course }}
            </span>
          </div>
        </div>
        <div class="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-4 text-white shadow-card">
          <div class="flex items-center gap-2">
            <FlaskConical :size="18" class="text-accent" />
            <h2 class="text-base font-semibold">实践教学</h2>
          </div>
          <p class="mt-1 text-[11px] text-white/60">实验、实训、项目与实习场景</p>
          <ul class="mt-3 space-y-2">
            <li
              v-for="item in major.practical_training"
              :key="item"
              class="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2 text-[11px]"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-secondary" />
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-white p-4 shadow-card">
        <SectionHeading title="就业方向" subtitle="典型领域、岗位与发展路径" />
        <div class="mt-3 grid gap-4 md:grid-cols-3">
          <div>
            <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Briefcase :size="14" class="text-primary" />
              就业领域
            </p>
            <p v-for="item in major.employment_directions" :key="item" class="mt-2 text-[11px] text-slate-500">
              · {{ item }}
            </p>
          </div>
          <div>
            <p class="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
              <Target :size="14" class="text-secondary" />
              典型岗位
            </p>
            <p v-for="item in major.employment_roles" :key="item" class="mt-2 text-[11px] text-slate-500">
              · {{ item }}
            </p>
          </div>
          <div class="rounded-xl bg-slate-50 p-3.5">
            <p class="text-xs font-semibold text-slate-800">发展路径</p>
            <p class="mt-2 text-[11px] leading-5 text-slate-500">{{ major.development_path }}</p>
          </div>
        </div>
        <p class="mt-4 text-[10px] text-slate-400">不提供就业率、薪资等未经数据支撑的指标。</p>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="所属学院" subtitle="通过 college_id 关联" />
      <RouterLink
        v-if="college"
        :to="`/colleges/${college.id}`"
        class="mt-3 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-card transition active:scale-[0.99]"
      >
        <div class="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
          <SmartImage :src="college.image" :alt="`${college.name}氛围图`" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="flex items-center gap-1 text-xs font-semibold text-slate-900">
            <Building2 :size="13" class="text-primary" />
            {{ college.name }}
          </p>
          <p class="mt-1 truncate text-[10px] text-slate-400">{{ college.englishName }}</p>
          <p class="mt-2 line-clamp-2 text-[10px] leading-4 text-slate-500">{{ college.summary }}</p>
          <p class="mt-2 inline-flex items-center gap-0.5 text-[10px] font-medium text-primary">
            进入学院详情
            <ArrowRight :size="12" />
          </p>
        </div>
      </RouterLink>
    </section>

    <section class="mt-7 px-4">
      <RouterLink
        :to="`/admission/scores?major=${major.id}`"
        class="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card transition active:scale-[0.99]"
      >
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-accent">
          <TrendingUp :size="19" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-xs font-semibold text-slate-900">查询该专业模拟录取记录</p>
          <p class="mt-0.5 text-[10px] text-slate-400">带当前专业 ID 进入历年录取查询</p>
        </div>
        <ArrowRight :size="15" class="text-primary" />
      </RouterLink>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="相关专业" subtitle="同学院的其他模拟专业" action-label="更多专业" action-to="/majors" />
      <div class="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <MajorCard
          v-for="item in relatedMajors"
          :key="item.id"
          :major="item"
          compact
          :show-compare="false"
        />
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
        <div class="flex items-center gap-2">
          <Bot :size="20" />
          <h2 class="text-base font-semibold">向 AI 校园顾问咨询</h2>
        </div>
        <p class="mt-1.5 text-[11px] text-white/75">问题与专业信息将通过 URL 参数传递，当前不调用真实 AI 服务。</p>
        <div class="mt-4 grid gap-2 md:grid-cols-2">
          <button
            v-for="item in aiQuestions"
            :key="item.label"
            type="button"
            class="rounded-xl bg-white/15 px-3 py-2.5 text-left text-[11px] font-medium backdrop-blur transition active:scale-95"
            @click="askAI(item.question)"
          >
            {{ item.label }}
          </button>
        </div>
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center">
      <RouterLink to="/majors" class="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
        <ArrowLeft :size="12" />
        返回专业列表
      </RouterLink>
      <p class="mt-3 text-[10px] leading-4 text-slate-400">
        本专业信息、课程与实践安排均为模拟演示内容，不构成真实招生信息。
      </p>
    </footer>
  </div>

  <div v-else class="px-4 pb-8 pt-4">
    <DemoNotice compact />
    <div class="mt-6 rounded-2xl bg-white p-8 text-center shadow-card">
      <GraduationCap class="mx-auto h-10 w-10 text-slate-300" />
      <h1 class="mt-3 text-lg font-semibold text-slate-900">未找到该专业</h1>
      <p class="mt-2 text-[11px] text-slate-500">专业 ID：{{ majorId }}，请返回专业列表重新选择。</p>
      <RouterLink
        to="/majors"
        class="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-white"
      >
        <ArrowLeft :size="13" />
        返回专业列表
      </RouterLink>
    </div>
  </div>
</template>
