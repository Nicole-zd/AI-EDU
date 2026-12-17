export interface EntryItem {
  id: string
  title: string
  subtitle: string
  route: string
  icon: string
  tone: 'primary' | 'secondary' | 'accent'
}

export interface MajorRecord {
  id: string
  name: string
  college_id: string
  category: string
  duration: string
  degree: string
  tags: string[]
  summary: string
  introduction: string
  development_direction: string
  training_goal: string
  training_features: string[]
  courses: string[]
  practical_training: string[]
  employment_directions: string[]
  employment_roles: string[]
  development_path: string
  image: string
  heat: string
  isHot: boolean
}

export interface MajorItem {
  id: string
  name: string
  college: string
  tags: string[]
  summary: string
  image: string
  heat: string
  route: string
}

export interface MajorCategory {
  id: string
  label: string
}

export interface NewsItem {
  id: string
  category: string
  title: string
  date: string
  summary: string
  image: string
  route: string
}

export interface SchoolFeature {
  id: string
  title: string
  description: string
  tag: string
  image: string
  route: string
}

export interface SchoolStat {
  label: string
  value: string
  unit: string
}

export interface SchoolTimelineItem {
  year: string
  title: string
  description: string
}

export interface SchoolPillar {
  title: string
  description: string
  icon: string
}

export interface PlatformItem {
  title: string
  type: string
  description: string
  image: string
}

export interface DisciplineStat {
  category: string
  count: number
  tone: 'primary' | 'secondary' | 'accent'
}

export interface CollegeFeature {
  name: string
  description: string
}

export interface College {
  id: string
  name: string
  englishName: string
  summary: string
  image: string
  category: string
  features: CollegeFeature[]
  tags: string[]
  faculty: {
    total: number
    senior: number
    dualTeacher: number
  }
  platforms: string[]
  accent: 'primary' | 'secondary' | 'accent'
}

export interface CampusArea {
  id: string
  name: string
  subtitle: string
  description: string
  image: string
  tags: string[]
}

export interface SchoolProfile {
  name: string
  shortName: string
  slogan: string
  intro: string
  approach: string
  disciplineIdea: string
  positioning: SchoolPillar[]
  features: SchoolFeature[]
  timeline: SchoolTimelineItem[]
  disciplines: DisciplineStat[]
  platforms: PlatformItem[]
  talent: SchoolPillar[]
  stats: SchoolStat[]
}

export interface PagePlaceholderConfig {
  title: string
  description: string
  icon: string
  highlights: string[]
  context?: string
}
