import type { EntryItem, MajorItem } from '@/types'
import { SCHOOL_NAME, SCHOOL_PROFILE, SCHOOL_STATS } from '@/data/school'
import { getCollegeName } from '@/data/colleges'
import { MAJORS } from '@/data/majors'
import { CAMPUS_NEWS } from '@/data/campus'

export { SCHOOL_NAME, SCHOOL_STATS, CAMPUS_NEWS }

export const QUICK_ENTRIES: EntryItem[] = [
  {
    id: 'school',
    title: '学校概况',
    subtitle: '认识校园',
    route: '/school',
    icon: 'School',
    tone: 'primary',
  },
  {
    id: 'majors',
    title: '专业探索',
    subtitle: '找到方向',
    route: '/majors',
    icon: 'Compass',
    tone: 'secondary',
  },
  {
    id: 'teachers',
    title: '师资力量',
    subtitle: '遇见良师',
    route: '/teachers',
    icon: 'Users',
    tone: 'accent',
  },
  {
    id: 'admissions',
    title: '招生政策',
    subtitle: '报考指南',
    route: '/admission',
    icon: 'GraduationCap',
    tone: 'primary',
  },
  {
    id: 'history',
    title: '历年录取',
    subtitle: '分数参考',
    route: '/admission/scores',
    icon: 'TrendingUp',
    tone: 'secondary',
  },
  {
    id: 'freshman',
    title: '新生入学',
    subtitle: '启程指南',
    route: '/freshman',
    icon: 'Backpack',
    tone: 'accent',
  },
]

export const AI_QUICK_QUESTIONS = [
  '哪些专业适合我？',
  '学校有哪些特色？',
  '招生政策是什么？',
]

export const HOT_MAJORS: MajorItem[] = MAJORS.filter((major) => major.isHot).map((major) => ({
  id: major.id,
  name: major.name,
  college: getCollegeName(major.college_id),
  tags: major.tags,
  summary: major.summary,
  image: major.image,
  heat: major.heat,
  route: `/majors?major=${major.id}`,
}))

export const SCHOOL_FEATURES = SCHOOL_PROFILE.features
