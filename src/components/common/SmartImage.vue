<script setup lang="ts">
import { ref, watch } from 'vue'
import { ImageOff } from '@lucide/vue'

const props = defineProps<{
  src: string
  alt: string
}>()

const failed = ref(false)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="relative h-full w-full overflow-hidden bg-slate-100">
    <img
      v-if="!failed"
      :src="props.src"
      :alt="props.alt"
      loading="lazy"
      class="h-full w-full object-cover"
      @error="failed = true"
    />
    <div
      v-else
      class="flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-blue-100 via-white to-emerald-100 text-slate-400"
    >
      <ImageOff :size="22" />
      <span class="text-[10px]">图片暂未加载</span>
    </div>
  </div>
</template>
