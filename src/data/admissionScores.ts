import type { AdmissionScore } from '@/types/admission'
import { MAJORS } from '@/data/majors'
import {
  ADMISSION_BATCHES,
  ADMISSION_PROVINCES,
  ADMISSION_SUBJECT_TYPES,
  ADMISSION_YEARS,
} from '@/data/admissionPlans'

// 所有录取记录均为虚构演示数据，不对应任何真实高校录取结果。
// 年份、省份、科类、批次、专业分别保存；查询不自动回退到其他年份。
function hashNumber(value: string): number {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function valueAt(seed: string, offset: number): number {
  return hashNumber(`${seed}:${offset}`) % 1000
}

function subjectForMajor(index: number): string {
  const major = MAJORS[index]
  if (major.category === '外国语类' || major.category === '人文与教育类') {
    return index % 2 === 0 ? '历史类' : '综合改革'
  }
  if (major.category === '经济管理类' || major.category === '建筑与设计类') {
    return index % 2 === 0 ? '综合改革' : '历史类'
  }
  return ADMISSION_SUBJECT_TYPES[0]
}

const ANCHOR_SCORES: AdmissionScore[] = [
  {
    id: 'score-anchor-2024-ai-jiangsu',
    academic_year: '2024',
    province: '江苏省',
    subject_type: '物理类',
    admission_batch: '本科批',
    major_id: 'ai',
    minimum_score: 568,
    minimum_rank: 26000,
    planned_count: 8,
    admitted_count: 8,
    source: '模拟演示数据，非真实录取结果',
    is_demo: true,
  },
  {
    id: 'score-anchor-2025-ai-jiangsu',
    academic_year: '2025',
    province: '江苏省',
    subject_type: '物理类',
    admission_batch: '本科批',
    major_id: 'ai',
    minimum_score: 579,
    minimum_rank: 22000,
    planned_count: 9,
    admitted_count: 9,
    source: '模拟演示数据，非真实录取结果',
    is_demo: true,
  },
  {
    id: 'score-anchor-2026-ai-jiangsu',
    academic_year: '2026',
    province: '江苏省',
    subject_type: '物理类',
    admission_batch: '本科批',
    major_id: 'ai',
    minimum_score: 586,
    minimum_rank: 19800,
    planned_count: 10,
    admitted_count: 10,
    source: '模拟演示数据，非真实录取结果',
    is_demo: true,
  },
]

function buildScore(index: number): AdmissionScore {
  const majorIndex = index % MAJORS.length
  const major = MAJORS[majorIndex]
  const academicYear = ADMISSION_YEARS[Math.floor(index / 40) % ADMISSION_YEARS.length]
  const province = ADMISSION_PROVINCES[index % ADMISSION_PROVINCES.length]
  const subjectType = subjectForMajor(majorIndex)
  const admissionBatch = index % 6 === 0 ? ADMISSION_BATCHES[1] : ADMISSION_BATCHES[0]
  const seed = `score-${index}-${major.id}-${academicYear}-${province}-${subjectType}-${admissionBatch}`
  const scoreOffset = valueAt(seed, 1)
  const rankOffset = valueAt(seed, 2)
  const plannedCount = 2 + (valueAt(seed, 3) % 9)
  const admittedCount = index % 3 === 0 ? undefined : Math.max(1, plannedCount - (valueAt(seed, 4) % 3))

  return {
    id: `score-${index + 1}-${major.id}-${academicYear}`,
    academic_year: academicYear,
    province,
    subject_type: subjectType,
    admission_batch: admissionBatch,
    major_id: major.id,
    minimum_score: 470 + (scoreOffset % 130),
    minimum_rank: 12000 + rankOffset * 45,
    planned_count: plannedCount,
    ...(admittedCount === undefined ? {} : { admitted_count: admittedCount }),
    source: '模拟演示数据，非真实录取结果',
    is_demo: true,
  }
}

export const ADMISSION_SCORES: AdmissionScore[] = [
  ...ANCHOR_SCORES,
  ...Array.from({ length: 117 }, (_, index) => buildScore(index)),
]
