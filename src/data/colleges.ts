import type { College } from '@/types'
import { getMajorCountByCollege } from '@/data/majors'

// 8 个学院均为模拟数据，id 与专业数据中的 college_id 对应。
export const COLLEGES: College[] = [
  {
    id: 'intelligent-manufacturing',
    name: '智能制造学院',
    englishName: 'School of Intelligent Manufacturing',
    summary: '面向新工科建设，聚焦机械设计、机器人控制与数字化生产，构建从基础到产线的工程训练链条。',
    image: '/images/feature-robot.jpg',
    category: '工科',
    features: [
      { name: '机器人控制', description: '围绕运动控制与感知系统，完成机器人工程实践任务。' },
      { name: '数字工厂', description: '以数字孪生和产线仿真连接课堂知识与制造场景。' },
      { name: '工程实训', description: '通过项目制训练，形成从设计到调试的完整工程能力。' },
    ],
    tags: ['新工科', '产教融合', '智能制造'],
    faculty: { total: 86, senior: 32, dualTeacher: 41 },
    platforms: ['智能制造实训中心', '机器人控制实验室', '数字孪生工程平台'],
    accent: 'primary',
  },
  {
    id: 'computer-ai',
    name: '计算机与人工智能学院',
    englishName: 'School of Computer Science and Artificial Intelligence',
    summary: '围绕人工智能、软件工程与数据智能，强化算法基础、系统开发与真实项目实践。',
    image: '/images/feature-coding.jpg',
    category: '信息',
    features: [
      { name: '智能算法', description: '学习机器学习与智能感知方法，并在模拟场景中验证。' },
      { name: '软件工程', description: '按团队项目流程完成需求分析、设计、开发与测试。' },
      { name: '数据智能', description: '围绕数据采集、治理与分析构建行业数据应用能力。' },
    ],
    tags: ['人工智能', '重点项目制', '跨学科'],
    faculty: { total: 94, senior: 38, dualTeacher: 47 },
    platforms: ['人工智能实验室', '软件工程实践中心', '数据智能创新平台'],
    accent: 'secondary',
  },
  {
    id: 'electronic-info',
    name: '电子信息学院',
    englishName: 'School of Electronic Information',
    summary: '面向电子信息产业，培养电路设计、通信系统与工业自动化方向的应用型工程技术人才。',
    image: '/images/college-electronics.jpg',
    category: '信息',
    features: [
      { name: '嵌入式系统', description: '结合硬件与软件实践，完成嵌入式控制项目。' },
      { name: '通信网络', description: '学习网络架构与信息传输技术，开展仿真实验。' },
      { name: '自动控制', description: '面向工业现场，训练检测、驱动与系统调试能力。' },
    ],
    tags: ['电子信息', '工业智能', '实验导向'],
    faculty: { total: 72, senior: 26, dualTeacher: 35 },
    platforms: ['电子系统实验室', '通信仿真中心', '自动控制实验平台'],
    accent: 'accent',
  },
  {
    id: 'economics-management',
    name: '经济管理学院',
    englishName: 'School of Economics and Management',
    summary: '以数字经济和现代服务业为背景，训练学生的数据分析、经营决策与团队协作能力。',
    image: '/images/college-business.jpg',
    category: '经管',
    features: [
      { name: '数字管理', description: '将数字工具引入组织管理与经营决策教学。' },
      { name: '商务数据', description: '通过真实数据集训练分析与可视化表达能力。' },
      { name: '案例教学', description: '用行业案例串联课堂讨论与团队项目。' },
    ],
    tags: ['数字经济', '管理实践', '校企合作'],
    faculty: { total: 68, senior: 24, dualTeacher: 31 },
    platforms: ['经济管理案例中心', '商务数据分析实验室', '创新创业工作坊'],
    accent: 'primary',
  },
  {
    id: 'architecture-design',
    name: '建筑与设计学院',
    englishName: 'School of Architecture and Design',
    summary: '融合空间设计、建筑技术与数字媒体，以工作室制度推动创意表达和工程落地。',
    image: '/images/college-design.jpg',
    category: '设计与建筑',
    features: [
      { name: '空间设计', description: '从场地调研到方案表达，训练完整的设计流程。' },
      { name: '数字媒体', description: '结合视觉与交互工具，拓展创意表达形式。' },
      { name: '城市更新', description: '关注社区与城市空间的小尺度更新实践。' },
    ],
    tags: ['设计工作室', '项目制', '跨学科'],
    faculty: { total: 61, senior: 22, dualTeacher: 28 },
    platforms: ['建筑设计工作室', '数字媒体实验室', '城市更新研究平台'],
    accent: 'accent',
  },
  {
    id: 'life-health',
    name: '生命健康学院',
    englishName: 'School of Life and Health Sciences',
    summary: '围绕生物技术、医工交叉与健康产业，建设实验教学与产业实践结合的培养场景。',
    image: '/images/college-health.jpg',
    category: '生命健康',
    features: [
      { name: '生物实验', description: '通过基础实验训练规范操作与数据分析能力。' },
      { name: '医工交叉', description: '结合工程方法与健康需求开展综合项目。' },
      { name: '健康产业', description: '了解健康服务场景，拓展产业应用认知。' },
    ],
    tags: ['生命科学', '实践教学', '健康服务'],
    faculty: { total: 58, senior: 21, dualTeacher: 26 },
    platforms: ['生物检测实验室', '医工交叉创新平台', '健康服务实践中心'],
    accent: 'secondary',
  },
  {
    id: 'foreign-languages',
    name: '外国语学院',
    englishName: 'School of Foreign Languages',
    summary: '以语言应用能力为核心，拓展跨文化沟通、商务翻译与数字化语言服务场景。',
    image: '/images/college-language.jpg',
    category: '人文社科',
    features: [
      { name: '语言服务', description: '面向真实场景训练语言沟通与服务能力。' },
      { name: '跨文化', description: '通过比较与交流项目理解不同文化背景。' },
      { name: '商务翻译', description: '围绕商务与技术文本开展口笔译训练。' },
    ],
    tags: ['国际交流', '语言应用', '数字语言'],
    faculty: { total: 52, senior: 19, dualTeacher: 22 },
    platforms: ['语言学习中心', '同声传译模拟室', '跨文化沟通工作坊'],
    accent: 'primary',
  },
  {
    id: 'humanities-education',
    name: '人文与教育学院',
    englishName: 'School of Humanities and Education',
    summary: '关注语言表达、教育技术与文化传播，培养具有人文素养和实践能力的复合型人才。',
    image: '/images/college-humanities.jpg',
    category: '人文社科',
    features: [
      { name: '教育技术', description: '将数字工具融入教学设计与课堂实践。' },
      { name: '创意写作', description: '通过工作坊形式提升文本表达与创意产出。' },
      { name: '文化传播', description: '围绕文化内容策划与传播开展实践项目。' },
    ],
    tags: ['人文素养', '教育实践', '文化创意'],
    faculty: { total: 49, senior: 18, dualTeacher: 23 },
    platforms: ['教育技术中心', '创意写作工作坊', '文化传播实践平台'],
    accent: 'accent',
  },
]

export function getCollegeById(id: string): College | undefined {
  return COLLEGES.find((college) => college.id === id)
}

export function getCollegeName(id: string): string {
  return getCollegeById(id)?.name ?? '未关联学院'
}

export function getCollegeCategories(): string[] {
  return Array.from(new Set(COLLEGES.map((college) => college.category)))
}

export function getCollegeWithMajorCount(id: string) {
  const college = getCollegeById(id)
  return college ? { ...college, majorCount: getMajorCountByCollege(id) } : undefined
}
