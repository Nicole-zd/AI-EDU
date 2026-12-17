<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Award, Check, Clock, GraduationCap, Heart, Plus } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { getCollegeName } from '@/data/colleges'
import { useFavoritesStore } from '@/stores/favorites'
import { useCompareStore } from '@/stores/compare'
import { showToast } from '@/composables/useToast'
import type { MajorRecord } from '@/types'

const props = withDefaults(
  defineProps<{
    major: MajorRecord
    compact?: boolean
    showCompare?: boolean
  }>(),
  { compact: false, showCompare: true },
)

const favorites = useFavoritesStore()
const compare = useCompareStore()
const collegeName = computed(() => getCollegeName(props.major.college_id))

function toggleFavorite() {
  const added = favorites.toggle(props.major.id)
  showToast(added ? `已收藏「${props.major.name}」` : `已取消收藏「${props.major.name}」`)
}

function addToCompare() {
  const result = compare.add(props.major.id)
  showToast(result.message)
}
</script>

<template>
  <article class="overflow-hidden rounded-2xl bg-white shadow-card transition active:scale-[0.99]">
    <div class="relative" :class="compact ? 'h-24' : 'h-36'">
      <RouterLink :to="`/majors/${major.id}`" class="block h-full w-full">
        <SmartImage :src="major.image" :alt="`${major.name}专业配图`" />
      </RouterLink>
      <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
      <span class="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-primary">
        {{ major.category }}
      </span>
      <button
        type="button"
        class="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow-sm transition active:scale-95"
        :class="favorites.isFavorite(major.id) ? 'text-rose-500' : 'text-slate-400'"
        :aria-label="favorites.isFavorite(major.id) ? `取消收藏${major.name}` : `收藏${major.name}`"
        @click="toggleFavorite"
      >
        <Heart :size="14" :fill="favorites.isFavorite(major.id) ? 'currentColor' : 'none'" />
      </button>
      <RouterLink
        :to="`/majors/${major.id}`"
        class="absolute bottom-3 left-3 right-3 truncate text-sm font-semibold text-white"
      >
        {{ major.name }}
      </RouterLink>
    </div>

    <div class="p-3.5">
      <p class="flex items-center gap-1 text-[10px] text-slate-400">
        <GraduationCap :size="12" />
        {{ collegeName }}
      </p>
      <div class="mt-2 flex flex-wrap gap-1.5">
        <span class="inline-flex items-center gap-1 rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary">
          <Clock :size="10" />
          {{ major.duration }}
        </span>
        <span class="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[9px] text-secondary">
          <Award :size="10" />
          {{ major.degree }}
        </span>
      </div>
      <p v-if="!compact" class="mt-2.5 line-clamp-2 text-[11px] leading-5 text-slate-500">
        {{ major.summary }}
      </p>
      <div v-if="!compact" class="mt-2 flex flex-wrap gap-1">
        <span
          v-for="tag in major.tags"
          :key="tag"
          class="rounded-md bg-slate-50 px-1.5 py-0.5 text-[9px] text-slate-500"
        >
          {{ tag }}
        </span>
      </div>

      <div class="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <button
          v-if="showCompare"
          type="button"
          class="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-medium transition active:scale-95"
          :class="compare.isSelected(major.id) ? 'bg-emerald-50 text-secondary' : 'bg-slate-100 text-slate-600'"
          @click="addToCompare"
        >
          <Check v-if="compare.isSelected(major.id)" :size="12" />
          <Plus v-else :size="12" />
          {{ compare.isSelected(major.id) ? '已加入对比' : '加入对比' }}
        </button>
        <span v-else />
        <RouterLink :to="`/majors/${major.id}`" class="inline-flex items-center gap-0.5 text-[10px] font-medium text-primary">
          查看详情
          <ArrowRight :size="12" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>
