import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCompareStore, MAX_COMPARE_ITEMS } from '@/stores/compare'

const storage = new Map<string, string>()

vi.stubGlobal('localStorage', {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => {
    storage.set(key, value)
  },
  removeItem: (key: string) => {
    storage.delete(key)
  },
  clear: () => storage.clear(),
})

describe('专业对比状态', () => {
  beforeEach(() => {
    storage.clear()
    setActivePinia(createPinia())
  })

  it('最多加入 3 个专业', () => {
    const compare = useCompareStore()
    expect(compare.add('ai').ok).toBe(true)
    expect(compare.add('robot').ok).toBe(true)
    expect(compare.add('software').ok).toBe(true)
    expect(compare.count).toBe(3)

    const fourth = compare.add('manufacturing')
    expect(fourth.ok).toBe(false)
    expect(fourth.message).toContain('最多')
    expect(compare.count).toBe(3)
  })

  it('支持移除与清空', () => {
    const compare = useCompareStore()
    compare.add('ai')
    compare.add('robot')
    compare.remove('ai')
    expect(compare.ids).toEqual(['robot'])
    compare.clear()
    expect(compare.count).toBe(0)
  })

  it('状态持久化到 localStorage', () => {
    const compare = useCompareStore()
    compare.add('ai')
    expect(storage.get('zhixiao-ai:compare')).toContain('ai')
    expect(MAX_COMPARE_ITEMS).toBe(3)
  })
})
