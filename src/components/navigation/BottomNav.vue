<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { Home, Compass, Bot, UserRound } from '@lucide/vue'

const route = useRoute()

const items = [
  { key: 'home', label: '首页', route: '/', icon: Home },
  { key: 'explore', label: '探索', route: '/majors', icon: Compass },
  { key: 'ai', label: 'AI顾问', route: '/ai', icon: Bot },
  { key: 'user', label: '我的', route: '/user', icon: UserRound },
]

const activeKey = computed(() => {
  if (route.path === '/') return 'home'
  if (route.path === '/ai') return 'ai'
  if (route.path === '/user') return 'user'
  return 'explore'
})
</script>

<template>
  <nav
    class="safe-bottom fixed bottom-0 left-1/2 z-30 w-full max-w-[480px] -translate-x-1/2 border-t border-slate-100 bg-white/95 backdrop-blur md:max-w-[720px] lg:max-w-[860px]"
  >
    <div class="grid grid-cols-4">
      <RouterLink
        v-for="item in items"
        :key="item.key"
        :to="item.route"
        class="relative flex flex-col items-center gap-1 py-2.5 text-[10px] transition-colors"
        :class="activeKey === item.key ? 'text-primary' : 'text-slate-400'"
      >
        <span
          v-if="activeKey === item.key"
          class="absolute -top-px h-0.5 w-7 rounded-full bg-primary"
        />
        <component
          :is="item.icon"
          :size="20"
          :stroke-width="activeKey === item.key ? 2.4 : 1.8"
        />
        <span :class="activeKey === item.key ? 'font-semibold' : ''">{{ item.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
