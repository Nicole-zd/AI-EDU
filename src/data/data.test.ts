import { describe, expect, it } from 'vitest'
import { COLLEGES, getCollegeById } from '@/data/colleges'
import { MAJORS, MAJOR_CATEGORIES, getMajorsByCollege } from '@/data/majors'
import { CAMPUS_AREAS } from '@/data/campus'

describe('模拟数据体系', () => {
  it('包含 8 个模拟学院', () => {
    expect(COLLEGES).toHaveLength(8)
  })

  it('包含 24 个不重复的专业', () => {
    expect(MAJORS).toHaveLength(24)
    expect(new Set(MAJORS.map((major) => major.id)).size).toBe(24)
  })

  it('每个专业都通过 college_id 关联到有效学院', () => {
    for (const major of MAJORS) {
      expect(getCollegeById(major.college_id)).toBeDefined()
    }
  })

  it('每个专业都具备详情与对比所需字段', () => {
    for (const major of MAJORS) {
      expect(major.category).toBeTruthy()
      expect(major.duration).toBeTruthy()
      expect(major.degree).toBeTruthy()
      expect(major.introduction).toBeTruthy()
      expect(major.training_goal).toBeTruthy()
      expect(major.courses.length).toBeGreaterThan(0)
      expect(major.practical_training.length).toBeGreaterThan(0)
      expect(major.employment_directions.length).toBeGreaterThan(0)
      expect(major.image).toBeTruthy()
    }
  })

  it('专业分类共 8 类且每类都有专业', () => {
    expect(MAJOR_CATEGORIES).toHaveLength(8)
    for (const category of MAJOR_CATEGORIES) {
      expect(MAJORS.some((major) => major.category === category.label)).toBe(true)
    }
  })

  it('每个学院都拥有至少一个下属专业', () => {
    for (const college of COLLEGES) {
      expect(getMajorsByCollege(college.id).length).toBeGreaterThan(0)
    }
  })

  it('校园全景包含六个模拟区域', () => {
    expect(CAMPUS_AREAS.map((area) => area.id)).toEqual([
      'overview',
      'teaching',
      'lab',
      'library',
      'life',
      'sports',
    ])
  })
})
