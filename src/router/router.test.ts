import { describe, expect, it } from 'vitest'
import router from '@/router'

describe('基础路由', () => {
  it('包含全部核心业务路由', () => {
    const paths = router.getRoutes().map((route) => route.path)
    for (const path of [
      '/',
      '/school',
      '/colleges',
      '/majors',
      '/teachers',
      '/admissions',
      '/freshman',
      '/campus',
      '/ai',
      '/user',
    ]) {
      expect(paths).toContain(path)
    }
  })

  it('解析学院详情路由', () => {
    const route = router.resolve('/colleges/computer-ai')
    expect(route.name).toBe('college-detail')
    expect(route.params.collegeId).toBe('computer-ai')
  })

  it('解析专业详情与专业对比路由', () => {
    const detail = router.resolve('/majors/ai')
    expect(detail.name).toBe('major-detail')
    expect(detail.params.majorId).toBe('ai')

    const compare = router.resolve('/major-compare')
    expect(compare.name).toBe('major-compare')
  })

  it('解析招生模块路由', () => {
    expect(router.resolve('/admission').name).toBe('admission-policies')
    expect(router.resolve('/admission/plans').name).toBe('admission-plans')
    expect(router.resolve('/admission/scores').name).toBe('admission-scores')
    expect(router.resolve('/admissions').name).toBe('admissions')
    expect(router.resolve('/admissions/plans').name).toBe('admission-plans-legacy')
    expect(router.resolve('/admissions/scores').name).toBe('admission-scores-legacy')
  })

  it('配置了 catch-all 404 路由', () => {
    const matched = router.resolve('/unknown-page').matched
    expect(matched.some((route) => route.name === 'not-found')).toBe(true)
  })
})
