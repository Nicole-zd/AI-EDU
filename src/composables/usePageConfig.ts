import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { PagePlaceholderConfig } from '@/types'
import { MAJORS, getMajorById } from '@/data/majors'
import { getCollegeName } from '@/data/colleges'
import { CAMPUS_NEWS } from '@/data/campus'

const PAGE_CONFIG: Record<string, PagePlaceholderConfig> = {
  '/school': {
    title: '学校概况',
    description: '了解华东理工应用技术大学的办学理念、历史沿革与校园环境。',
    icon: 'School',
    highlights: ['学校简介', '发展沿革', '校园环境'],
  },
  '/colleges': {
    title: '学院列表',
    description: '浏览学校各学院设置，发现适合自己的学术 Community。',
    icon: 'Building2',
    highlights: ['学院介绍', '特色方向', '联系方式'],
  },
  '/majors': {
    title: '专业探索',
    description: '按兴趣与学科方向探索专业，查看模拟培养方案与就业前景。',
    icon: 'Compass',
    highlights: ['专业目录', '热门推荐', '培养方向'],
  },
  '/teachers': {
    title: '师资力量',
    description: '认识活跃在教学与科研一线的教师团队。',
    icon: 'Users',
    highlights: ['名师风采', '教学成果', '科研方向'],
  },
  '/admissions': {
    title: '招生政策',
    description: '查询招生计划、录取规则与报考常见问题。',
    icon: 'GraduationCap',
    highlights: ['招生计划', '录取规则', '常见问题'],
  },
  '/freshman': {
    title: '新生入学',
    description: '从报到到选课，帮助新生快速融入校园。',
    icon: 'Backpack',
    highlights: ['报到流程', '入学准备', '校园卡指南'],
  },
  '/campus': {
    title: '校园生活',
    description: '探索食堂、宿舍、社团与运动空间，感受校园日常。',
    icon: 'Coffee',
    highlights: ['食在校园', '住宿服务', '学生社团'],
  },
  '/ai': {
    title: 'AI校园顾问',
    description: '通过自然语言咨询招生、专业与校园生活相关问题。',
    icon: 'Bot',
    highlights: ['智能问答', '话题推荐', '服务指南'],
  },
  '/user': {
    title: '个人中心',
    description: '管理个人资料与收藏内容（演示账号，无需登录）。',
    icon: 'UserRound',
    highlights: ['我的资料', '我的收藏', '意见反馈'],
  },
}

function queryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

export function usePageConfig() {
  const route = useRoute()

  const config = computed<PagePlaceholderConfig>(() => {
    const base = PAGE_CONFIG[route.path] ?? {
      title: '页面建设中',
      description: '该模块即将上线，敬请期待。',
      icon: 'Construction',
      highlights: ['功能规划中', '数据准备中'],
    }
    const q = queryString(route.query.q)
    const keyword = queryString(route.query.keyword)
    const majorId = queryString(route.query.major)
    const majorEntityId = queryString(route.query.majorId)
    const newsId = queryString(route.query.news)
    const tab = queryString(route.query.tab)
    const topic = queryString(route.query.topic)
    const module = queryString(route.query.module)

    if (route.path === '/ai') {
      const major = getMajorById(majorEntityId)
      const majorInfo = major
        ? ` · 关联专业：${major.name}（ID：${major.id}）`
        : majorId
          ? ` · 关联专业：${majorId}`
          : ''
      const admissionPairs: Array<[string, string]> = [
        ['年份', queryString(route.query.academic_year) || queryString(route.query.year)],
        ['省份', queryString(route.query.province)],
        ['科类', queryString(route.query.subject_type)],
        ['批次', queryString(route.query.admission_batch)],
        ['专业ID', majorEntityId || queryString(route.query.major_id)],
        ['关键词', queryString(route.query.keyword)],
        ['分类', queryString(route.query.category)],
      ]
      const admissionInfo =
        module.startsWith('admission') && admissionPairs.some(([, value]) => value)
          ? ` · 招生查询条件：${admissionPairs
              .filter(([, value]) => value)
              .map(([label, value]) => `${label}=${value}`)
              .join('、')}`
          : ''
      if (q) {
        return { ...base, context: `已带入咨询问题：${q}${majorInfo}${admissionInfo}` }
      }
      if (majorInfo || admissionInfo) {
        return { ...base, context: `已带入咨询信息${majorInfo}${admissionInfo}` }
      }
    }
    if (keyword && route.path === '/majors') {
      return { ...base, context: `已带入搜索关键词：${keyword}` }
    }
    if (majorId) {
      const major = MAJORS.find((item) => item.id === majorId)
      return {
        ...base,
        title: major ? `专业探索 · ${major.name}` : base.title,
        context: major
          ? `已选中专业：${major.name}（${getCollegeName(major.college_id)}）`
          : `已带入专业ID：${majorId}`,
      }
    }
    if (newsId) {
      const news = CAMPUS_NEWS.find((item) => item.id === newsId)
      return { ...base, context: news ? `已带入模拟资讯：${news.title}` : `已带入资讯ID：${newsId}` }
    }
    if (tab === 'history') {
      return { ...base, title: '历年录取', context: '已切换到模拟历年录取数据入口' }
    }
    if (topic) {
      return { ...base, context: `已带入专题：${topic}` }
    }
    return base
  })

  return { config }
}
