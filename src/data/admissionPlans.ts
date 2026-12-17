import type { AdmissionPlan } from '@/types/admission'
import { MAJORS } from '@/data/majors'

// 所有招生计划均为虚构演示数据，不对应任何真实高校或省份招生计划。
export const ADMISSION_YEARS = ['2024', '2025', '2026']
export const ADMISSION_PROVINCES = ['江苏省', '浙江省', '安徽省', '山东省', '河南省', '上海市']
export const ADMISSION_SUBJECT_TYPES = ['物理类', '历史类', '综合改革']
export const ADMISSION_BATCHES = ['本科批', '本科提前批']

function subjectForMajor(index: number): string {
  const major = MAJORS[index]
  if (major.category === '外国语类' || major.category === '人文与教育类') {
    return index % 2 === 0 ? '历史类' : '综合改革'
  }
  if (major.category === '经济管理类' || major.category === '建筑与设计类') {
    return index % 2 === 0 ? '综合改革' : '历史类'
  }
  return '物理类'
}

function tuitionForCategory(category: string): number {
  if (category === '建筑与设计类') return 9800
  if (category === '计算机与人工智能类') return 7800
  if (category === '生命健康类') return 7200
  if (category === '经济管理类' || category === '外国语类' || category === '人文与教育类') return 6200
  return 6800
}

function buildPlan(index: number): AdmissionPlan {
  const majorIndex = index % MAJORS.length
  const major = MAJORS[majorIndex]
  const academicYear = ADMISSION_YEARS[Math.floor(index / MAJORS.length) % ADMISSION_YEARS.length]
  const province = ADMISSION_PROVINCES[index % ADMISSION_PROVINCES.length]
  const subjectType = subjectForMajor(majorIndex)
  const admissionBatch = index % 7 === 0 ? '本科提前批' : '本科批'
  const plannedCount = 2 + ((index * 7 + MAJORS.indexOf(major)) % 9)
  const tuitionFee = tuitionForCategory(major.category)

  return {
    id: `plan-${index + 1}-${major.id}-${academicYear}`,
    academic_year: academicYear,
    province,
    subject_type: subjectType,
    admission_batch: admissionBatch,
    major_id: major.id,
    planned_count: plannedCount,
    tuition_fee: tuitionFee,
    duration: major.duration,
    source: '模拟演示数据，非真实招生计划',
    effective_date: `${academicYear}-05-20`,
    status: academicYear === '2024' ? '模拟失效' : '模拟有效',
    is_demo: true,
  }
}

export const ADMISSION_PLANS: AdmissionPlan[] = Array.from({ length: 60 }, (_, index) =>
  buildPlan(index),
)
