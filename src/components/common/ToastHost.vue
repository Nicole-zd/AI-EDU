<script setup lang="ts">
import { CircleCheck } from '@lucide/vue'
import { useToast } from '@/composables/useToast'

const { toast } = useToast()
</script>

<template>
  <Transition
    enter-active-class="transition duration-200"
    enter-from-class="translate-y-2 opacity-0"
    leave-active-class="transition duration-200"
    leave-to-class="translate-y-2 opacity-0"
  >
    <div
      v-if="toast"
      class="pointer-events-none fixed bottom-36 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-900/90 px-4 py-2 text-[11px] text-white shadow-lg"
    >
      <CircleCheck :size="13" class="text-secondary" />
      {{ toast }}
    </div>
  </Transition>
</template>
