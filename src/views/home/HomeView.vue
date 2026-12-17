<script setup lang="ts">
import HomeHeader from '@/components/business/HomeHeader.vue'
import HeroBanner from '@/components/business/HeroBanner.vue'
import AiConsultEntry from '@/components/business/AiConsultEntry.vue'
import QuickEntries from '@/components/business/QuickEntries.vue'
import HotMajors from '@/components/business/HotMajors.vue'
import SchoolFeatures from '@/components/business/SchoolFeatures.vue'
import CampusNews from '@/components/business/CampusNews.vue'
</script>

<template>
  <div class="home-view">
    <HomeHeader />
    <HeroBanner />
    <AiConsultEntry />
    <QuickEntries />
    <HotMajors />
    <SchoolFeatures />
    <CampusNews />

    <footer class="px-5 pb-8 pt-8 text-center">
      <p class="text-[10px] leading-4 text-slate-400">
        智校AI · 华东理工应用技术大学（虚构）<br />
        本站所有学校、专业、资讯与数据均为模拟演示内容，不构成真实招生信息。
      </p>
    </footer>
  </div>
</template>
