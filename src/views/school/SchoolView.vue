<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight, Sparkles, Building2, GraduationCap } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import SmartImage from '@/components/common/SmartImage.vue'
import NamedIcon from '@/components/common/NamedIcon.vue'
import SchoolTimeline from '@/components/business/SchoolTimeline.vue'
import DisciplineBars from '@/components/business/DisciplineBars.vue'
import CollegeCard from '@/components/business/CollegeCard.vue'
import { SCHOOL_PROFILE, SCHOOL_STATS } from '@/data/school'
import { COLLEGES } from '@/data/colleges'
import { CAMPUS_AREAS } from '@/data/campus'

const route = useRoute()
const profile = SCHOOL_PROFILE

const topic = computed(() => {
  const value = route.query.topic
  const id = typeof value === 'string' ? value : ''
  return profile.features.find((feature) => feature.id === id)
})

const galleryAreas = computed(() => CAMPUS_AREAS.filter((area) => area.id !== 'overview').slice(0, 3))
</script>

<template>
  <div>
    <div v-if="topic" class="px-4 pt-3">
      <div class="rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] text-primary">
        你从首页专题「{{ topic.title }}」进入学校概况，以下内容为模拟展示。
      </div>
    </div>

    <section class="px-4 pt-3">
      <div class="relative h-[300px] overflow-hidden rounded-[28px] bg-primary text-white shadow-card md:h-[360px]">
        <div class="absolute inset-0">
          <SmartImage src="/images/campus-hero.jpg" alt="校园主视觉氛围图" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-primary/20" />
        <div class="relative flex h-full flex-col justify-between p-5">
          <span class="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px] backdrop-blur">
            <Sparkles :size="12" />
            学校展示中心 · 模拟数据
          </span>
          <div>
            <p class="text-[11px] text-white/75">{{ profile.name }}</p>
            <h1 class="mt-1 text-2xl font-semibold leading-tight">认识一所面向未来的应用型大学</h1>
            <p class="mt-2 max-w-[520px] text-xs leading-5 text-white/85">{{ profile.slogan }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <RouterLink
                to="/"
                class="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-primary"
              >
                <ArrowLeft :size="14" />
                返回首页
              </RouterLink>
              <RouterLink
                to="/colleges"
                class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur"
              >
                <Building2 :size="14" />
                进入学院中心
              </RouterLink>
              <RouterLink
                to="/admission"
                class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur"
              >
                <GraduationCap :size="14" />
                招生政策中心
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
    </div>

    <section class="mt-5 px-4">
      <div class="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div class="rounded-2xl bg-white p-5 shadow-card">
          <SectionHeading title="学校简介" subtitle="INTERACTIVE PROFILE · 模拟介绍" />
          <p class="mt-3 text-[13px] leading-7 text-slate-600">{{ profile.intro }}</p>
          <p class="mt-3 text-[12px] leading-6 text-slate-500">{{ profile.approach }}</p>
        </div>
        <div class="rounded-2xl bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
          <p class="text-[11px] text-white/75">学校数据概览</p>
          <div class="mt-4 grid grid-cols-3 gap-2">
            <div v-for="stat in SCHOOL_STATS" :key="stat.label">
              <p class="text-xl font-semibold leading-none">
                {{ stat.value }}<span class="ml-0.5 text-[10px] font-normal">{{ stat.unit }}</span>
              </p>
              <p class="mt-1.5 text-[10px] text-white/70">{{ stat.label }}</p>
            </div>
          </div>
          <p class="mt-5 border-t border-white/20 pt-3 text-[10px] leading-4 text-white/70">
            以上数据均为演示用模拟数据，不代表任何真实高校统计口径。
          </p>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="办学定位" subtitle="学校围绕三个方向组织人才培养" />
      <div class="mt-3 grid gap-2.5 md:grid-cols-3">
        <div
          v-for="pillar in profile.positioning"
          :key="pillar.title"
          class="rounded-2xl border border-blue-50 bg-white p-4 shadow-card"
        >
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
            <NamedIcon :name="pillar.icon" :size="20" />
          </div>
          <h3 class="mt-3 text-sm font-semibold text-slate-900">{{ pillar.title }}</h3>
          <p class="mt-1.5 text-[11px] leading-5 text-slate-500">{{ pillar.description }}</p>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="办学特色" subtitle="从实验平台到智慧学习空间" />
      <div class="mt-3 grid gap-3 md:grid-cols-3">
        <RouterLink
          v-for="feature in profile.features"
          :key="feature.id"
          :to="feature.route"
          class="group overflow-hidden rounded-2xl bg-white shadow-card transition active:scale-[0.99]"
        >
          <div class="relative h-32">
            <SmartImage :src="feature.image" :alt="`${feature.title}配图`" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
            <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[9px] text-slate-700">
              {{ feature.tag }}
            </span>
            <p class="absolute bottom-3 left-3 text-sm font-semibold text-white">{{ feature.title }}</p>
          </div>
          <div class="p-3.5">
            <p class="line-clamp-2 text-[11px] leading-5 text-slate-500">{{ feature.description }}</p>
            <p class="mt-2 flex items-center gap-1 text-[10px] font-medium text-primary">
              查看相关场景
              <ArrowRight :size="12" />
            </p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-white p-4 shadow-card">
        <SectionHeading title="学校发展历程" subtitle="虚构学校的发展节点 · 时间轴" />
        <SchoolTimeline :items="profile.timeline" />
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-white p-4 shadow-card">
        <SectionHeading title="学科专业建设" subtitle="按学院类别统计的模拟专业分布" />
        <div class="grid gap-4 md:grid-cols-[1fr_0.8fr]">
          <DisciplineBars :items="profile.disciplines" />
          <div class="rounded-2xl bg-slate-50 p-4">
            <div class="flex items-center gap-2 text-primary">
              <GraduationCap :size="18" />
              <p class="text-xs font-semibold">建设思路</p>
            </div>
            <p class="mt-2 text-[11px] leading-5 text-slate-600">{{ profile.disciplineIdea }}</p>
            <p class="mt-3 text-[10px] text-slate-400">专业数量为模拟数据，与学院中心数据保持一致。</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="教学科研平台" subtitle="模拟实验实训与创新空间" />
      <div class="mt-3 grid gap-3 md:grid-cols-2">
        <div
          v-for="platform in profile.platforms"
          :key="platform.title"
          class="flex gap-3 rounded-2xl bg-white p-3 shadow-card"
        >
          <div class="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
            <SmartImage :src="platform.image" :alt="`${platform.title}配图`" />
          </div>
          <div class="min-w-0 py-0.5">
            <span class="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] text-secondary">{{ platform.type }}</span>
            <h3 class="mt-1.5 truncate text-xs font-semibold text-slate-900">{{ platform.title }}</h3>
            <p class="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-500">{{ platform.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <div class="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-5 text-white shadow-card">
        <div>
          <h2 class="text-base font-semibold text-white">人才培养特色</h2>
          <p class="mt-0.5 text-xs text-white/60">PROJECT-BASED LEARNING · 模拟培养体系</p>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
          <div v-for="(item, index) in profile.talent" :key="item.title" class="rounded-xl bg-white/10 p-3 backdrop-blur">
            <div class="flex items-center justify-between">
              <NamedIcon :name="item.icon" :size="18" />
              <span class="text-[10px] text-white/50">0{{ index + 1 }}</span>
            </div>
            <h3 class="mt-3 text-xs font-semibold">{{ item.title }}</h3>
            <p class="mt-1.5 text-[10px] leading-4 text-white/70">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading
        title="校园环境展示"
        subtitle="图片为氛围示意，非学校实景"
        action-label="查看校园全景"
        action-to="/campus"
      />
      <div class="mt-3 grid gap-3 md:grid-cols-3">
        <RouterLink
          v-for="area in galleryAreas"
          :key="area.id"
          :to="`/campus?topic=${area.id}`"
          class="relative block h-36 overflow-hidden rounded-2xl shadow-card"
        >
          <SmartImage :src="area.image" :alt="`${area.name}氛围图`" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
          <div class="absolute inset-x-0 bottom-0 p-3 text-white">
            <p class="text-sm font-semibold">{{ area.name }}</p>
            <p class="mt-0.5 truncate text-[10px] text-white/75">{{ area.subtitle }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading
        title="进入学院中心"
        :subtitle="`浏览 ${COLLEGES.length} 个模拟学院及其下属专业`"
        action-label="全部学院"
        action-to="/colleges"
      />
      <div class="mt-3 grid gap-2.5 md:grid-cols-4">
        <CollegeCard v-for="college in COLLEGES" :key="college.id" :college="college" compact />
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center">
      <p class="text-[10px] leading-4 text-slate-400">
        本页学校信息、图片场景与统计数据均为模拟演示内容，不构成真实招生信息。
      </p>
      <RouterLink to="/" class="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
        <ArrowLeft :size="12" />
        返回首页
      </RouterLink>
    </footer>
  </div>
</template>
