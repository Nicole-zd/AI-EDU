<script setup lang="ts">
import PagePlaceholder from '@/components/business/PagePlaceholder.vue'
import { usePageConfig } from '@/composables/usePageConfig'

const { config } = usePageConfig()
</script>

<template>
  <PagePlaceholder :config="config" />
</template>
