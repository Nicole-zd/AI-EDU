export type AdmissionDemoStatus = '模拟有效' | '模拟失效'

export interface AdmissionPolicy {
  id: string
  title: string
  category: string
  academic_year: string
  summary: string
  content: string
  applicable_scope: string
  effective_date: string
  expiry_date: string
  source: string
  status: AdmissionDemoStatus
  is_demo: boolean
  related_major_ids: string[]
  related_college_ids: string[]
}

export interface AdmissionPlan {
  id: string
  academic_year: string
  province: string
  subject_type: string
  admission_batch: string
  major_id: string
  planned_count: number
  tuition_fee: number
  duration: string
  source: string
  effective_date: string
  status: AdmissionDemoStatus
  is_demo: boolean
}

export interface AdmissionScore {
  id: string
  academic_year: string
  province: string
  subject_type: string
  admission_batch: string
  major_id: string
  minimum_score: number
  minimum_rank: number
  planned_count: number
  admitted_count?: number
  source: string
  is_demo: boolean
}

export interface AdmissionPolicyFilters {
  keyword?: string
  category?: string
  academic_year?: string
}

export interface AdmissionPlanFilters {
  academic_year?: string
  province?: string
  subject_type?: string
  admission_batch?: string
  major_id?: string
  keyword?: string
  sort?: 'default' | 'planned_desc'
}

export interface AdmissionScoreFilters {
  academic_year?: string
  province?: string
  subject_type?: string
  admission_batch?: string
  major_id?: string
  keyword?: string
  sort?: 'default' | 'score_desc' | 'rank_asc'
}

export interface AdmissionFilterOptions {
  years: string[]
  provinces: string[]
  subjectTypes: string[]
  batches: string[]
  majors: Array<{ id: string; name: string; college: string }>
  policyCategories: string[]
}

export interface AdmissionHistoryPoint {
  academic_year: string
  minimum_score: number
  minimum_rank: number
  planned_count: number
}
