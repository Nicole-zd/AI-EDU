<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import {
  ArrowLeft,
  Building2,
  GraduationCap,
  Users,
  Award,
  BookOpenText,
  FlaskConical,
} from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { getCollegeById } from '@/data/colleges'
import { getMajorsByCollege } from '@/data/majors'

const route = useRoute()
const collegeId = computed(() => {
  const value = route.params.collegeId
  return typeof value === 'string' ? value : ''
})
const college = computed(() => getCollegeById(collegeId.value))
const majors = computed(() => getMajorsByCollege(collegeId.value))

const facultyStats = computed(() => {
  if (!college.value) return []
  const { total, senior, dualTeacher } = college.value.faculty
  return [
    { label: '模拟专任教师', value: total, percent: 100, tone: 'bg-primary' },
    { label: '高级职称', value: senior, percent: Math.round((senior / total) * 100), tone: 'bg-secondary' },
    {
      label: '双师型教师',
      value: dualTeacher,
      percent: Math.round((dualTeacher / total) * 100),
      tone: 'bg-accent',
    },
  ]
})

watchEffect(() => {
  document.title = college.value ? `${college.value.name} · 智校AI` : '学院未找到 · 智校AI'
})
</script>

<template>
  <div v-if="college">
    <section class="px-4 pt-3">
      <div class="relative h-[280px] overflow-hidden rounded-[28px] text-white shadow-card md:h-[360px]">
        <div class="absolute inset-0">
          <SmartImage :src="college.image" :alt="`${college.name}主视觉氛围图`" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-900/50 to-primary/20" />
        <div class="relative flex h-full flex-col justify-between p-5">
          <RouterLink
            to="/colleges"
            class="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/18 px-3 py-1.5 text-[10px] backdrop-blur"
          >
            <ArrowLeft :size="13" />
            返回学院列表
          </RouterLink>
          <div>
            <span class="rounded-full bg-white/18 px-2 py-0.5 text-[9px] backdrop-blur">{{ college.category }} · 模拟学院</span>
            <h1 class="mt-2 text-2xl font-semibold">{{ college.name }}</h1>
            <p class="mt-1 text-[11px] text-white/75">{{ college.englishName }}</p>
            <div class="mt-3 flex flex-wrap gap-1.5">
              <span
                v-for="tag in college.tags"
                :key="tag"
                class="rounded-full bg-white/15 px-2 py-0.5 text-[9px] backdrop-blur"
              >
                {{ tag }}
              </span>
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
        <SectionHeading title="学院介绍" subtitle="COLLEGE PROFILE · 模拟介绍" />
        <p class="mt-3 text-[13px] leading-7 text-slate-600">{{ college.summary }}</p>
        <div class="mt-4 grid grid-cols-4 gap-2 border-t border-slate-100 pt-4">
          <div>
            <p class="text-lg font-semibold text-primary">{{ majors.length }}</p>
            <p class="mt-0.5 text-[10px] text-slate-400">模拟专业</p>
          </div>
          <div v-for="stat in facultyStats.slice(0, 3)" :key="stat.label">
            <p class="text-lg font-semibold text-primary">{{ stat.value }}</p>
            <p class="mt-0.5 text-[10px] text-slate-400">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="办学特色" subtitle="学院重点建设的三个方向" />
      <div class="mt-3 grid gap-2.5 md:grid-cols-3">
        <div v-for="feature in college.features" :key="feature.name" class="rounded-2xl bg-white p-4 shadow-card">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <BookOpenText :size="18" />
          </div>
          <p class="mt-3 text-xs font-semibold text-slate-800">{{ feature.name }}</p>
          <p class="mt-1 text-[10px] leading-4 text-slate-500">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div class="rounded-2xl bg-white p-4 shadow-card">
          <SectionHeading title="师资力量概况" subtitle="模拟师资结构" />
          <div class="mt-4 space-y-3">
            <div v-for="stat in facultyStats" :key="stat.label">
              <div class="flex items-center justify-between text-[11px]">
                <span class="flex items-center gap-1.5 text-slate-600">
                  <Users v-if="stat.label.includes('教师')" :size="12" />
                  <Award v-else :size="12" />
                  {{ stat.label }}
                </span>
                <span class="font-medium text-slate-700">{{ stat.value }} 人</span>
              </div>
              <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full" :class="stat.tone" :style="{ width: `${stat.percent}%` }" />
              </div>
            </div>
          </div>
          <p class="mt-4 text-[10px] text-slate-400">师资数据为演示用模拟数据，不涉及真实教师信息。</p>
        </div>

        <div class="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-4 text-white shadow-card">
          <div class="flex items-center gap-2">
            <FlaskConical :size="18" class="text-accent" />
            <h2 class="text-base font-semibold">教学科研平台</h2>
          </div>
          <p class="mt-1 text-[11px] text-white/60">支撑专业实践与创新项目的模拟平台</p>
          <ul class="mt-4 space-y-2.5">
            <li
              v-for="platform in college.platforms"
              :key="platform"
              class="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-[11px] backdrop-blur"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-secondary" />
              {{ platform }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="下属专业" subtitle="专业数据通过 college_id 与学院关联" />
      <div class="mt-3 grid gap-3 md:grid-cols-2">
        <RouterLink
          v-for="major in majors"
          :key="major.id"
          :to="`/majors?major=${major.id}`"
          class="flex gap-3 rounded-2xl bg-white p-3 shadow-card transition active:scale-[0.99]"
        >
          <div class="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
            <SmartImage :src="major.image" :alt="`${major.name}配图`" />
          </div>
          <div class="min-w-0 flex-1 py-0.5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="truncate text-xs font-semibold text-slate-900">{{ major.name }}</h3>
              <span class="text-[10px] font-medium text-accent">{{ major.heat }}</span>
            </div>
            <p class="mt-1.5 line-clamp-2 text-[10px] leading-4 text-slate-500">{{ major.summary }}</p>
            <div class="mt-2 flex flex-wrap gap-1">
              <span
                v-for="tag in major.tags"
                :key="tag"
                class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="相关校园资源" subtitle="继续探索学校与校园场景" />
      <div class="mt-3 grid grid-cols-2 gap-2.5">
        <RouterLink to="/campus?topic=lab" class="rounded-2xl bg-white p-4 shadow-card">
          <Building2 :size="18" class="text-primary" />
          <p class="mt-2 text-xs font-semibold text-slate-800">实验区全景</p>
          <p class="mt-1 text-[10px] text-slate-400">查看模拟实验实训场景</p>
        </RouterLink>
        <RouterLink to="/school?topic=lab" class="rounded-2xl bg-white p-4 shadow-card">
          <GraduationCap :size="18" class="text-secondary" />
          <p class="mt-2 text-xs font-semibold text-slate-800">教学科研平台</p>
          <p class="mt-1 text-[10px] text-slate-400">了解学校层面平台建设</p>
        </RouterLink>
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center">
      <RouterLink to="/colleges" class="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
        <ArrowLeft :size="12" />
        返回学院列表
      </RouterLink>
      <p class="mt-3 text-[10px] leading-4 text-slate-400">
        本页学院、师资、平台与专业信息均为模拟演示内容。<br />
        专业详情暂未开放，点击专业将进入专业探索页面并携带专业 ID。
      </p>
    </footer>
  </div>

  <div v-else class="px-4 pb-8 pt-4">
    <DemoNotice compact />
    <div class="mt-6 rounded-2xl bg-white p-8 text-center shadow-card">
      <Building2 class="mx-auto h-10 w-10 text-slate-300" />
      <h1 class="mt-3 text-lg font-semibold text-slate-900">未找到该学院</h1>
      <p class="mt-2 text-[11px] text-slate-500">学院 ID：{{ collegeId }}，请返回学院列表重新选择。</p>
      <RouterLink
        to="/colleges"
        class="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-white"
      >
        <ArrowLeft :size="13" />
        返回学院列表
      </RouterLink>
    </div>
  </div>
</template>
