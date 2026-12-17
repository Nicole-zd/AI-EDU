import { describe, expect, it } from 'vitest'
import { ADMISSION_POLICIES } from '@/data/admissionPolicies'
import { ADMISSION_PLANS } from '@/data/admissionPlans'
import { ADMISSION_SCORES } from '@/data/admissionScores'
import { getMajorById } from '@/data/majors'
import {
  getAdmissionPlans,
  getAdmissionPolicies,
  getAdmissionScores,
  getAvailableAdmissionFilters,
  getMajorAdmissionHistory,
} from '@/composables/useAdmissionQuery'

describe('招生模拟数据', () => {
  it('包含 12 篇招生政策且均为模拟演示内容', () => {
    expect(ADMISSION_POLICIES).toHaveLength(12)
    expect(ADMISSION_POLICIES.every((policy) => policy.is_demo)).toBe(true)
    expect(new Set(ADMISSION_POLICIES.map((policy) => policy.category)).size).toBe(6)
  })

  it('包含 60 条招生计划且全部关联有效专业', () => {
    expect(ADMISSION_PLANS).toHaveLength(60)
    for (const plan of ADMISSION_PLANS) {
      expect(getMajorById(plan.major_id)).toBeDefined()
      expect(plan.is_demo).toBe(true)
      expect(['2024', '2025', '2026']).toContain(plan.academic_year)
    }
  })

  it('包含 120 条录取记录且全部关联有效专业', () => {
    expect(ADMISSION_SCORES).toHaveLength(120)
    for (const score of ADMISSION_SCORES) {
      expect(getMajorById(score.major_id)).toBeDefined()
      expect(score.is_demo).toBe(true)
      expect(['2024', '2025', '2026']).toContain(score.academic_year)
    }
  })

  it('年份筛选不回退到其他年份', () => {
    expect(getAdmissionPlans({ academic_year: '2027' })).toHaveLength(0)
    expect(getAdmissionScores({ academic_year: '2027' })).toHaveLength(0)
  })

  it('不同省份、科类、批次组合不会串数据', () => {
    const result = getAdmissionScores({
      academic_year: '2026',
      province: '江苏省',
      subject_type: '物理类',
      admission_batch: '本科批',
      major_id: 'ai',
    })
    expect(result.length).toBeGreaterThan(0)
    expect(
      result.every(
        (score) =>
          score.academic_year === '2026' &&
          score.province === '江苏省' &&
          score.subject_type === '物理类' &&
          score.admission_batch === '本科批' &&
          score.major_id === 'ai',
      ),
    ).toBe(true)
  })

  it('趋势数据来自实际记录且只返回存在的年份', () => {
    const history = getMajorAdmissionHistory('ai', {
      province: '江苏省',
      subject_type: '物理类',
      admission_batch: '本科批',
    })
    expect(history.map((point) => point.academic_year)).toEqual(['2024', '2025', '2026'])
    expect(history.map((point) => point.minimum_score)).toEqual([568, 579, 586])
  })

  it('政策搜索与筛选项可用', () => {
    expect(getAdmissionPolicies({ category: '录取规则' })).toHaveLength(2)
    expect(getAdmissionPolicies({ keyword: '最低位次' }).length).toBeGreaterThan(0)
    const options = getAvailableAdmissionFilters()
    expect(options.majors).toHaveLength(24)
    expect(options.years).toEqual(['2024', '2025', '2026'])
  })
})
