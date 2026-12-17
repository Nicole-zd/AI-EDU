import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'zhixiao-ai:favorites'

function readFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<string[]>(readFavorites())

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.value))
    } catch {
      // 隐私模式下无法写入时，仅保留内存状态
    }
  }

  function isFavorite(id: string) {
    return ids.value.includes(id)
  }

  function toggle(id: string) {
    if (isFavorite(id)) {
      ids.value = ids.value.filter((item) => item !== id)
    } else {
      ids.value = [...ids.value, id]
    }
    persist()
    return isFavorite(id)
  }

  return { ids, isFavorite, toggle }
})
