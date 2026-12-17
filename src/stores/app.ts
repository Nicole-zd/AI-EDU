import { defineStore } from 'pinia'
import { ref } from 'vue'
import { SCHOOL_NAME } from '@/data/mockData'

export const useAppStore = defineStore('app', () => {
  const schoolName = ref(SCHOOL_NAME)
  const isDemo = ref(true)

  return { schoolName, isDemo }
})
