<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { CAMPUS_NEWS } from '@/data/mockData'
import { formatDate } from '@/utils'
</script>

<template>
  <section class="mt-7 px-4">
    <div class="flex items-end justify-between px-1">
      <div>
        <h2 class="section-title">校园资讯</h2>
        <p class="section-subtitle">以下内容均为模拟资讯</p>
      </div>
      <RouterLink to="/campus" class="flex items-center gap-0.5 text-[11px] text-primary">
        资讯列表
        <ArrowRight :size="13" />
      </RouterLink>
    </div>

    <div class="mt-3 grid gap-3 md:grid-cols-3">
      <RouterLink
        v-for="news in CAMPUS_NEWS"
        :key="news.id"
        :to="news.route"
        class="flex gap-3 rounded-2xl bg-white p-3 shadow-card transition active:scale-[0.99]"
      >
        <div class="h-20 w-24 shrink-0 overflow-hidden rounded-xl">
          <SmartImage :src="news.image" :alt="`${news.title}配图`" />
        </div>
        <div class="min-w-0 flex-1 py-0.5">
          <div class="flex items-center gap-1.5">
            <span class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] font-medium text-primary">
              {{ news.category }}
            </span>
            <span class="rounded-md bg-amber-50 px-1.5 py-0.5 text-[9px] text-amber-600">模拟</span>
            <span class="ml-auto text-[9px] text-slate-400">{{ formatDate(news.date) }}</span>
          </div>
          <h3 class="mt-1.5 truncate text-[12px] font-semibold text-slate-900">{{ news.title }}</h3>
          <p class="mt-1 line-clamp-2 text-[10px] leading-4 text-slate-500">{{ news.summary }}</p>
          <span class="mt-1.5 inline-flex items-center gap-0.5 text-[10px] font-medium text-primary">
            查看详情
            <ArrowRight :size="11" />
          </span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
