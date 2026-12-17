<script setup lang="ts">
defineProps<{ compact?: boolean }>()
</script>

<template>
  <div
    class="flex items-start gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[11px] leading-4 text-amber-700"
    :class="compact ? 'text-[10px]' : ''"
  >
    <Info class="mt-0.5 h-3.5 w-3.5 shrink-0" :stroke-width="2.2" />
    <span>演示数据均为模拟数据，高校与相关内容均为虚构，仅用于产品展示。</span>
  </div>
</template>

<script lang="ts">
import { Info } from '@lucide/vue'
export default { components: { Info } }
</script>
