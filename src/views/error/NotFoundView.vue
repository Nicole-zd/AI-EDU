<script setup lang="ts">
import { Compass } from '@lucide/vue'
</script>

<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
    <div class="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-primary">
      <Compass :size="38" />
    </div>
    <p class="mt-6 text-5xl font-bold text-primary">404</p>
    <h1 class="mt-2 text-lg font-semibold text-slate-900">页面走丢了</h1>
    <p class="mt-2 text-xs text-slate-500">你访问的页面不存在，返回首页继续探索吧。</p>
    <RouterLink
      to="/"
      class="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white shadow-card"
    >
      返回首页
    </RouterLink>
  </div>
</template>
