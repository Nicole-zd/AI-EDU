<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Heart, Flame } from '@lucide/vue'
import SmartImage from '@/components/common/SmartImage.vue'
import { HOT_MAJORS } from '@/data/mockData'
import { useFavoritesStore } from '@/stores/favorites'
import type { MajorItem } from '@/types'

const router = useRouter()
const favorites = useFavoritesStore()
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | undefined

function showToast(message: string) {
  toast.value = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 1800)
}

function goDetail(major: MajorItem) {
  router.push(major.route)
}

function toggleFavorite(major: MajorItem) {
  const added = favorites.toggle(major.id)
  showToast(added ? `已收藏「${major.name}」` : `已取消收藏「${major.name}」`)
}

onBeforeUnmount(() => {
  if (toastTimer) clearTimeout(toastTimer)
})
</script>

<template>
  <section class="mt-7 px-4">
    <div class="flex items-end justify-between px-1">
      <div>
        <h2 class="section-title">热门专业</h2>
        <p class="section-subtitle">热度与简介均为模拟数据</p>
      </div>
      <RouterLink to="/majors" class="flex items-center gap-0.5 text-[11px] text-primary">
        全部专业
        <ArrowRight :size="13" />
      </RouterLink>
    </div>

    <div class="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-4">
      <article
        v-for="major in HOT_MAJORS"
        :key="major.id"
        role="button"
        tabindex="0"
        class="overflow-hidden rounded-2xl bg-white shadow-card transition active:scale-[0.98]"
        @click="goDetail(major)"
        @keydown.enter="goDetail(major)"
        @keydown.space.prevent="goDetail(major)"
      >
        <div class="relative h-20">
          <SmartImage :src="major.image" :alt="`${major.name}专业配图`" />
          <span class="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-accent backdrop-blur">
            <Flame :size="10" />
            {{ major.heat }} 热度
          </span>
          <button
            type="button"
            class="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition active:scale-95"
            :class="favorites.isFavorite(major.id) ? 'text-rose-500' : 'text-slate-400'"
            :aria-label="favorites.isFavorite(major.id) ? `取消收藏${major.name}` : `收藏${major.name}`"
            @click.stop="toggleFavorite(major)"
          >
            <Heart :size="14" :fill="favorites.isFavorite(major.id) ? 'currentColor' : 'none'" />
          </button>
        </div>

        <div class="p-3">
          <h3 class="truncate text-[13px] font-semibold text-slate-900">{{ major.name }}</h3>
          <p class="mt-0.5 truncate text-[10px] text-slate-400">{{ major.college }}</p>
          <div class="mt-2 flex flex-wrap gap-1">
            <span
              v-for="tag in major.tags"
              :key="tag"
              class="rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] text-primary"
            >
              {{ tag }}
            </span>
          </div>
          <p class="mt-2 line-clamp-2 text-[10px] leading-4 text-slate-500">{{ major.summary }}</p>
          <div class="mt-2.5 flex items-center justify-between text-[10px] font-medium text-primary">
            <span>查看详情</span>
            <ArrowRight :size="12" />
          </div>
        </div>
      </article>
    </div>

    <Transition
      enter-active-class="transition duration-200"
      enter-from-class="translate-y-2 opacity-0"
      leave-active-class="transition duration-200"
      leave-to-class="translate-y-2 opacity-0"
    >
      <div
        v-if="toast"
        class="fixed bottom-24 left-1/2 z-40 -translate-x-1/2 rounded-full bg-slate-900/90 px-4 py-2 text-[11px] text-white shadow-lg"
      >
        {{ toast }}
      </div>
    </Transition>
  </section>
</template>
