<script setup lang="ts">
import { School } from '@lucide/vue'
import { useAppStore } from '@/stores/app'
import { computed } from 'vue'

const appStore = useAppStore()
const schoolName = computed(() => appStore.schoolName)
</script>

<template>
  <header class="flex items-center justify-between px-5 pb-3 pt-5">
    <div class="flex items-center gap-2">
      <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-card">
        <School :size="20" :stroke-width="2.2" />
      </div>
      <div>
        <p class="text-[11px] font-medium tracking-[0.2em] text-primary">智校 AI</p>
        <p class="text-[11px] text-slate-400">{{ schoolName }}</p>
      </div>
    </div>
    <span class="chip">演示版</span>
  </header>
</template>
