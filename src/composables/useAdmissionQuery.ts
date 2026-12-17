import type {
  AdmissionFilterOptions,
  AdmissionPlan,
  AdmissionPlanFilters,
  AdmissionPolicyFilters,
  AdmissionScore,
  AdmissionScoreFilters,
  AdmissionHistoryPoint,
} from '@/types/admission'
import { ADMISSION_POLICIES, POLICY_CATEGORIES } from '@/data/admissionPolicies'
import {
  ADMISSION_BATCHES,
  ADMISSION_PLANS,
  ADMISSION_PROVINCES,
  ADMISSION_SUBJECT_TYPES,
  ADMISSION_YEARS,
} from '@/data/admissionPlans'
import { ADMISSION_SCORES } from '@/data/admissionScores'
import { MAJORS } from '@/data/majors'
import { getCollegeName } from '@/data/colleges'

function majorIdsByKeyword(keyword?: string): string[] | undefined {
  const text = keyword?.trim().toLowerCase()
  if (!text) return undefined
  return MAJORS.filter((major) => major.name.toLowerCase().includes(text)).map((major) => major.id)
}

export function getAdmissionPolicies(filters: AdmissionPolicyFilters = {}) {
  const keyword = filters.keyword?.trim().toLowerCase() ?? ''
  return ADMISSION_POLICIES.filter((policy) => {
    if (filters.category && policy.category !== filters.category) return false
    if (filters.academic_year && policy.academic_year !== filters.academic_year) return false
    if (!keyword) return true
    return [policy.title, policy.summary, policy.content, policy.category]
      .join(' ')
      .toLowerCase()
      .includes(keyword)
  })
}

export function getAdmissionPlans(filters: AdmissionPlanFilters = {}): AdmissionPlan[] {
  const matchedIds = majorIdsByKeyword(filters.keyword)
  const result = ADMISSION_PLANS.filter((plan) => {
    if (filters.academic_year && plan.academic_year !== filters.academic_year) return false
    if (filters.province && plan.province !== filters.province) return false
    if (filters.subject_type && plan.subject_type !== filters.subject_type) return false
    if (filters.admission_batch && plan.admission_batch !== filters.admission_batch) return false
    if (filters.major_id && plan.major_id !== filters.major_id) return false
    if (matchedIds && !matchedIds.includes(plan.major_id)) return false
    return true
  })

  return filters.sort === 'planned_desc'
    ? [...result].sort((a, b) => b.planned_count - a.planned_count || a.id.localeCompare(b.id))
    : result
}

export function getAdmissionScores(filters: AdmissionScoreFilters = {}): AdmissionScore[] {
  const matchedIds = majorIdsByKeyword(filters.keyword)
  const result = ADMISSION_SCORES.filter((score) => {
    if (filters.academic_year && score.academic_year !== filters.academic_year) return false
    if (filters.province && score.province !== filters.province) return false
    if (filters.subject_type && score.subject_type !== filters.subject_type) return false
    if (filters.admission_batch && score.admission_batch !== filters.admission_batch) return false
    if (filters.major_id && score.major_id !== filters.major_id) return false
    if (matchedIds && !matchedIds.includes(score.major_id)) return false
    return true
  })

  if (filters.sort === 'score_desc') {
    return [...result].sort(
      (a, b) => b.minimum_score - a.minimum_score || a.minimum_rank - b.minimum_rank,
    )
  }
  if (filters.sort === 'rank_asc') {
    return [...result].sort(
      (a, b) => a.minimum_rank - b.minimum_rank || b.minimum_score - a.minimum_score,
    )
  }
  return result
}

// 趋势图只返回同一专业、同一省份、同一科类、同一批次下实际存在的年份，不补造缺失数据。
export function getMajorAdmissionHistory(
  majorId: string,
  dimension: {
    province?: string
    subject_type?: string
    admission_batch?: string
  } = {},
): AdmissionHistoryPoint[] {
  return ADMISSION_SCORES.filter(
    (score) =>
      score.major_id === majorId &&
      (!dimension.province || score.province === dimension.province) &&
      (!dimension.subject_type || score.subject_type === dimension.subject_type) &&
      (!dimension.admission_batch || score.admission_batch === dimension.admission_batch),
  )
    .sort((a, b) => a.academic_year.localeCompare(b.academic_year))
    .map((score) => ({
      academic_year: score.academic_year,
      minimum_score: score.minimum_score,
      minimum_rank: score.minimum_rank,
      planned_count: score.planned_count,
    }))
}

export function getAvailableAdmissionFilters(): AdmissionFilterOptions {
  return {
    years: [...ADMISSION_YEARS],
    provinces: [...ADMISSION_PROVINCES],
    subjectTypes: [...ADMISSION_SUBJECT_TYPES],
    batches: [...ADMISSION_BATCHES],
    policyCategories: [...POLICY_CATEGORIES],
    majors: MAJORS.map((major) => ({
      id: major.id,
      name: major.name,
      college: getCollegeName(major.college_id),
    })),
  }
}
