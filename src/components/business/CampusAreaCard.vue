<script setup lang="ts">
import { MapPin } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import type { CampusArea } from '@/types'

defineProps<{ area: CampusArea }>()
</script>

<template>
  <article class="overflow-hidden rounded-2xl bg-white shadow-card">
    <div class="relative h-36">
      <SmartImage :src="area.image" :alt="`${area.name}氛围图`" />
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
      <span class="absolute bottom-3 left-3 inline-flex items-center gap-1 text-[10px] font-medium text-white">
        <MapPin :size="12" />
        {{ area.subtitle }}
      </span>
    </div>
    <div class="p-3.5">
      <h3 class="text-sm font-semibold text-slate-900">{{ area.name }}</h3>
      <p class="mt-1.5 line-clamp-2 text-[11px] leading-5 text-slate-500">{{ area.description }}</p>
      <div class="mt-2.5 flex flex-wrap gap-1.5">
        <span
          v-for="tag in area.tags"
          :key="tag"
          class="rounded-md bg-slate-50 px-1.5 py-0.5 text-[9px] text-slate-500"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </article>
</template>
