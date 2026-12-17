<script setup lang="ts">
import type { Component } from 'vue'
import {
  Target,
  Layers,
  Cpu,
  FolderKanban,
  Users,
  Network,
  Lightbulb,
  CircleHelp,
} from '@lucide/vue'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number
  }>(),
  { size: 20 },
)

const iconMap: Record<string, Component> = {
  Target,
  Layers,
  Cpu,
  FolderKanban,
  Users,
  Network,
  Lightbulb,
}
</script>

<template>
  <component :is="iconMap[props.name] ?? CircleHelp" :size="props.size" :stroke-width="2" />
</template>
