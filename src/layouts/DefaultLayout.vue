<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/common/AppHeader.vue'
import BottomNav from '@/components/navigation/BottomNav.vue'
import ToastHost from '@/components/common/ToastHost.vue'

const route = useRoute()
const isHome = computed(() => route.path === '/')
const isWide = computed(() => route.meta.wide === true)
</script>

<template>
  <div class="app-shell">
    <AppHeader v-if="!isHome" />
    <main :class="isHome ? 'home-page' : isWide ? 'content-page' : 'page-container'">
      <RouterView />
    </main>
    <BottomNav />
    <ToastHost />
  </div>
</template>
