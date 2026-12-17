<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight, MapPinned, Sparkles } from '@lucide/vue'
import DemoNotice from '@/components/common/DemoNotice.vue'
import SectionHeading from '@/components/common/SectionHeading.vue'
import SmartImage from '@/components/common/SmartImage.vue'
import CampusAreaCard from '@/components/business/CampusAreaCard.vue'
import { CAMPUS_AREAS, CAMPUS_NEWS, getCampusAreaById } from '@/data/campus'
import { formatDate } from '@/utils'

const route = useRoute()

const topicId = computed(() => {
  const value = route.query.topic
  return typeof value === 'string' ? value : ''
})
const newsId = computed(() => {
  const value = route.query.news
  return typeof value === 'string' ? value : ''
})
const activeArea = computed(() => getCampusAreaById(topicId.value))
const activeNews = computed(() => CAMPUS_NEWS.find((news) => news.id === newsId.value))
const areaSummary = CAMPUS_AREAS.map((area) => area.name).join('、')
</script>

<template>
  <div>
    <section class="px-4 pt-3">
      <div class="relative h-[280px] overflow-hidden rounded-[28px] text-white shadow-card md:h-[360px]">
        <div class="absolute inset-0">
          <SmartImage src="/images/campus-panorama.jpg" alt="校园整体环境氛围图" />
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-primary/25" />
        <div class="relative flex h-full flex-col justify-between p-5">
          <div class="flex items-start justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px] backdrop-blur">
              <Sparkles :size="12" />
              校园全景 · 模拟场景
            </span>
            <RouterLink
              to="/"
              class="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[10px] backdrop-blur"
            >
              <ArrowLeft :size="12" />
              首页
            </RouterLink>
          </div>
          <div>
            <h1 class="text-2xl font-semibold">在校园里，遇见学习的更多可能</h1>
            <p class="mt-2 max-w-[520px] text-xs leading-5 text-white/80">
              {{ areaSummary }}共同构成模拟校园场景。图片均为氛围示意，不代表真实校园。
            </p>
            <p class="mt-3 inline-flex items-center gap-1 text-[10px] text-white/70">
              <MapPinned :size="12" />
              暂未接入真实地图 API
            </p>
          </div>
        </div>
      </div>
    </section>

    <div class="px-4 pt-4">
      <DemoNotice compact />
      <div v-if="activeArea" class="mt-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2 text-[11px] text-primary">
        当前聚焦：{{ activeArea.name }} · {{ activeArea.subtitle }}
      </div>
      <div v-if="activeNews" class="mt-2 rounded-xl border border-amber-100 bg-amber-50 px-3 py-2 text-[11px] text-amber-700">
        已带入模拟资讯：{{ activeNews.title }}（{{ formatDate(activeNews.date) }}）
      </div>
    </div>

    <section class="mt-6 px-4">
      <SectionHeading title="校园区域" subtitle="点击区域卡片可聚焦查看，内容均为模拟场景" />
      <div class="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <RouterLink
          v-for="area in CAMPUS_AREAS"
          :key="area.id"
          :to="{ path: '/campus', query: { topic: area.id } }"
          class="block rounded-2xl transition active:scale-[0.99]"
          :class="topicId === area.id ? 'ring-2 ring-primary ring-offset-2' : ''"
        >
          <CampusAreaCard :area="area" />
        </RouterLink>
      </div>
    </section>

    <section class="mt-7 px-4">
      <SectionHeading title="模拟校园资讯" subtitle="首页资讯入口会携带参数回到这里" action-label="学校概况" action-to="/school" />
      <div class="mt-3 grid gap-3 md:grid-cols-3">
        <div v-for="news in CAMPUS_NEWS" :key="news.id" class="overflow-hidden rounded-2xl bg-white shadow-card">
          <div class="h-28">
            <SmartImage :src="news.image" :alt="`${news.title}配图`" />
          </div>
          <div class="p-3.5">
            <div class="flex items-center gap-1.5">
              <span class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary">{{ news.category }}</span>
              <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] text-amber-600">模拟</span>
              <span class="ml-auto text-[9px] text-slate-400">{{ formatDate(news.date) }}</span>
            </div>
            <h3 class="mt-2 text-xs font-semibold text-slate-900">{{ news.title }}</h3>
            <p class="mt-1 text-[10px] leading-4 text-slate-500">{{ news.summary }}</p>
          </div>
        </div>
      </div>
    </section>

    <footer class="px-4 pb-8 pt-8 text-center">
      <p class="text-[10px] leading-4 text-slate-400">
        校园区域、场景描述与图片均为产品演示用途，不构成真实校园介绍。
      </p>
      <RouterLink to="/school" class="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-primary">
        了解学校
        <ArrowRight :size="12" />
      </RouterLink>
    </footer>
  </div>
</template>
