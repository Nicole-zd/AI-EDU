import type { SchoolProfile } from '@/types'

// 学校所有信息均为虚构演示数据，不代表任何真实高校。
export const SCHOOL_NAME = '华东理工应用技术大学'

export const SCHOOL_STATS = [
  { label: '模拟学院', value: '8', unit: '个' },
  { label: '模拟专业', value: '24', unit: '个' },
  { label: '实训平台', value: '26', unit: '个' },
]

export const SCHOOL_PROFILE: SchoolProfile = {
  name: SCHOOL_NAME,
  shortName: '智校AI',
  slogan: '从这里出发，把好奇心变成未来的竞争力。',
  intro:
    '华东理工应用技术大学是一所具有理工特色的虚构应用型高校。学校以工程教育为核心，围绕智能制造、人工智能、电子信息、生命健康与现代服务等方向组织教学，强调真实项目、实验实训与跨学科协作。',
  approach:
    '学校以“工科底色、数字能力、真实项目”为培养关键词，通过学院、实验室与校园服务场景协同，帮助学生完成从知识学习到实践应用的转化。',
  disciplineIdea:
    '以工科为主线，信息学科为支撑，协同经管、设计、生命健康与人文社科方向，形成跨学科课程群和项目实践链。',
  stats: SCHOOL_STATS,
  positioning: [
    {
      title: '应用导向',
      description: '课程设置贴近产业场景，以解决问题能力作为培养重点。',
      icon: 'Target',
    },
    {
      title: '产教融合',
      description: '与企业、实验室和实训平台协同设计项目化学习路径。',
      icon: 'Layers',
    },
    {
      title: '智慧校园',
      description: '用数字工具连接教学、学习与校园服务，提升协作效率。',
      icon: 'Cpu',
    },
  ],
  features: [
    {
      id: 'lab',
      title: '先进实验平台',
      description: '模拟建设多学科交叉实验室，让课堂知识在真实设备中落地。',
      tag: '实践教学',
      image: '/images/feature-lab.jpg',
      route: '/school?topic=lab',
    },
    {
      id: 'engineering',
      title: '智能工程训练',
      description: '从机器人控制到智能产线，以项目制学习打通工程能力链条。',
      tag: '新工科',
      image: '/images/feature-robot.jpg',
      route: '/colleges?topic=engineering',
    },
    {
      id: 'library',
      title: '智慧学习空间',
      description: '图书馆、研讨间与数字资源平台，支持自主学习和跨学科协作。',
      tag: '学风建设',
      image: '/images/feature-library.jpg',
      route: '/campus?topic=library',
    },
  ],
  timeline: [
    {
      year: '2005',
      title: '模拟建校',
      description: '设定工科基础学科框架，开始构建应用型人才培养体系。',
    },
    {
      year: '2012',
      title: '学院体系扩展',
      description: '模拟增设经济管理、建筑设计和外语等学院，学科布局更加完整。',
    },
    {
      year: '2018',
      title: '新工科建设',
      description: '围绕智能制造、人工智能与数据科学建设交叉课程模块。',
    },
    {
      year: '2023',
      title: '智慧校园升级',
      description: '模拟上线统一数字服务平台，打通教学、实训与校园服务入口。',
    },
    {
      year: '2026',
      title: '面向未来的规划',
      description: '持续扩展产教融合项目，建设跨学科创新实践社区。',
    },
  ],
  disciplines: [
    { category: '智能制造类', count: 3, tone: 'primary' },
    { category: '计算机与人工智能类', count: 3, tone: 'secondary' },
    { category: '电子信息类', count: 3, tone: 'accent' },
    { category: '经济管理类', count: 3, tone: 'primary' },
    { category: '建筑与设计类', count: 3, tone: 'secondary' },
    { category: '生命健康类', count: 3, tone: 'accent' },
    { category: '外国语类', count: 3, tone: 'primary' },
    { category: '人文与教育类', count: 3, tone: 'secondary' },
  ],
  platforms: [
    {
      title: '智能制造实训中心',
      type: '工程实训',
      description: '模拟工业产线、机器人控制与数字孪生训练场景。',
      image: '/images/feature-robot.jpg',
    },
    {
      title: '人工智能实验室',
      type: '科研平台',
      description: '支撑机器学习、智能感知与行业算法项目的实践教学。',
      image: '/images/feature-coding.jpg',
    },
    {
      title: '跨学科技能实验室',
      type: '实验教学',
      description: '面向化学、生物与材料方向的开放式实验教学空间。',
      image: '/images/feature-lab.jpg',
    },
    {
      title: '数字学习与研讨中心',
      type: '学习空间',
      description: '支持小组研讨、项目协作与数字资源检索。',
      image: '/images/feature-library.jpg',
    },
  ],
  talent: [
    {
      title: '项目制学习',
      description: '以真实问题驱动课程，让学习成果可被展示与评价。',
      icon: 'FolderKanban',
    },
    {
      title: '双导师协同',
      description: '校内教师与行业导师共同指导课程项目和实训任务。',
      icon: 'Users',
    },
    {
      title: '跨学科课程',
      description: '打破学院边界，组合技术、设计与管理能力训练。',
      icon: 'Network',
    },
    {
      title: '创新实践',
      description: '通过竞赛、工作坊和创新创业项目形成持续反馈。',
      icon: 'Lightbulb',
    },
  ],
}
