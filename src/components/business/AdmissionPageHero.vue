<script setup lang="ts">
import { Sparkles } from '@lucide/vue'

defineProps<{
  eyebrow: string
  title: string
  description: string
}>()
</script>

<template>
  <section class="px-4 pt-3">
    <div class="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-blue-500 p-5 text-white shadow-card">
      <div class="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/10" />
      <div class="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-secondary/25 blur-2xl" />
      <div class="relative">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[10px]">
          <Sparkles :size="12" />
          {{ eyebrow }}
        </span>
        <h1 class="mt-4 text-2xl font-semibold">{{ title }}</h1>
        <p class="mt-2 max-w-[560px] text-xs leading-5 text-white/80">{{ description }}</p>
        <div class="mt-4">
          <slot />
        </div>
      </div>
    </div>
  </section>
</template>
