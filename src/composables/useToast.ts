import { readonly, ref } from 'vue'

const message = ref('')
let timer: ReturnType<typeof setTimeout> | undefined

export function showToast(text: string) {
  message.value = text
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    message.value = ''
  }, 2000)
}

export function useToast() {
  return { toast: readonly(message), showToast }
}
