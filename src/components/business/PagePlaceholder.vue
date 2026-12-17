<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import {
  School,
  Building2,
  Compass,
  Users,
  GraduationCap,
  Backpack,
  Coffee,
  Bot,
  Construction,
} from '@lucide/vue'
import type { PagePlaceholderConfig } from '@/types'
import DemoNotice from '@/components/common/DemoNotice.vue'

const props = defineProps<{ config: PagePlaceholderConfig }>()

const iconMap: Record<string, Component> = {
  School,
  Building2,
  Compass,
  Users,
  GraduationCap,
  Backpack,
  Coffee,
  Bot,
}

const iconComponent = computed(() => iconMap[props.config.icon] ?? Construction)
</script>

<template>
  <div>
    <DemoNotice compact />
    <section class="mt-4 overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-blue-500 p-6 text-white shadow-card">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
        <component :is="iconComponent" :size="26" />
      </div>
      <h1 class="mt-5 text-2xl font-semibold">{{ config.title }}</h1>
      <p class="mt-2 text-xs leading-5 text-white/80">{{ config.description }}</p>
      <p
        v-if="config.context"
        class="mt-3 rounded-xl border border-white/25 bg-white/15 px-3 py-2 text-[11px] leading-4"
      >
        {{ config.context }}
      </p>
    </section>
    <section class="section-card mt-4">
      <h2 class="section-title">规划中的能力</h2>
      <div class="mt-3 grid grid-cols-2 gap-2">
        <div
          v-for="item in config.highlights"
          :key="item"
          class="rounded-xl bg-slate-50 px-3 py-4 text-center text-xs text-slate-600"
        >
          {{ item }}
        </div>
      </div>
    </section>
    <RouterLink
      to="/"
      class="mt-4 block rounded-2xl border border-blue-100 bg-blue-50 py-3 text-center text-sm font-medium text-primary"
    >
      返回首页
    </RouterLink>
  </div>
</template>
