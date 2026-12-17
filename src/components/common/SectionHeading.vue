<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'

defineProps<{
  title: string
  subtitle?: string
  actionLabel?: string
  actionTo?: string
}>()
</script>

<template>
  <div class="flex items-end justify-between gap-3">
    <div class="min-w-0">
      <h2 class="section-title">{{ title }}</h2>
      <p v-if="subtitle" class="section-subtitle">{{ subtitle }}</p>
    </div>
    <RouterLink
      v-if="actionTo && actionLabel"
      :to="actionTo"
      class="flex shrink-0 items-center gap-0.5 text-[11px] font-medium text-primary"
    >
      {{ actionLabel }}
      <ArrowRight :size="13" />
    </RouterLink>
  </div>
</template>
