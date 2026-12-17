import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const STORAGE_KEY = 'zhixiao-ai:compare'
export const MAX_COMPARE_ITEMS = 3

function readCompareIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .slice(0, MAX_COMPARE_ITEMS)
  } catch {
    return []
  }
}

export const useCompareStore = defineStore('compare', () => {
  const ids = ref<string[]>(readCompareIds())
  const count = computed(() => ids.value.length)
  const hasRoom = computed(() => count.value < MAX_COMPARE_ITEMS)

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.value))
    } catch {
      // 隐私模式下无法写入时，仅保留内存状态
    }
  }

  function isSelected(id: string) {
    return ids.value.includes(id)
  }

  function add(id: string): { ok: boolean; message: string } {
    if (isSelected(id)) {
      return { ok: true, message: '该专业已在对比栏中' }
    }
    if (!hasRoom.value) {
      return { ok: false, message: `最多只能同时对比 ${MAX_COMPARE_ITEMS} 个专业` }
    }
    ids.value = [...ids.value, id]
    persist()
    return { ok: true, message: '已加入对比' }
  }

  function remove(id: string) {
    ids.value = ids.value.filter((item) => item !== id)
    persist()
  }

  function clear() {
    ids.value = []
    persist()
  }

  return { ids, count, hasRoom, isSelected, add, remove, clear }
})
