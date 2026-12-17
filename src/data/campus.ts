import type { CampusArea, NewsItem } from '@/types'

// 校园区域与资讯均为虚构演示内容，图片为氛围示意。
export const CAMPUS_AREAS: CampusArea[] = [
  {
    id: 'overview',
    name: '校园整体环境',
    subtitle: 'Campus Overview',
    description: '模拟校园以开放草坪、轴线步道和现代教学楼构成主要空间序列，营造开放、绿色的学习氛围。',
    image: '/images/campus-panorama.jpg',
    tags: ['开放空间', '绿色校园', '氛围示意'],
  },
  {
    id: 'teaching',
    name: '教学区',
    subtitle: 'Teaching Zone',
    description: '多媒体教室、研讨教室与项目工作室组合布局，支持讲授、讨论和协作式学习。',
    image: '/images/campus-teaching.jpg',
    tags: ['智慧教室', '研讨空间', '项目教学'],
  },
  {
    id: 'lab',
    name: '实验区',
    subtitle: 'Innovation Labs',
    description: '集中建设工程训练、人工智能与跨学科实验平台，让课程项目在真实设备中验证。',
    image: '/images/news-lab.jpg',
    tags: ['工程训练', '交叉实验', '创新实践'],
  },
  {
    id: 'library',
    name: '图书馆',
    subtitle: 'Learning Commons',
    description: '模拟图书馆提供数字资源、安静研习区与小组研讨间，是学生自主学习的中心。',
    image: '/images/feature-library.jpg',
    tags: ['数字资源', '研习空间', '学术支持'],
  },
  {
    id: 'life',
    name: '学生生活区',
    subtitle: 'Student Life',
    description: '学生社区、社团活动空间与服务中心相邻布置，形成便捷、有温度的日常支持网络。',
    image: '/images/campus-life.jpg',
    tags: ['学生社区', '社团活动', '生活服务'],
  },
  {
    id: 'sports',
    name: '体育活动区',
    subtitle: 'Sports & Wellness',
    description: '室内运动空间与户外场地共同构成体育活动区，支持日常锻炼与社团训练。',
    image: '/images/campus-sports.jpg',
    tags: ['运动健康', '社团训练', '活力校园'],
  },
]

export const CAMPUS_NEWS: NewsItem[] = [
  {
    id: 'n1',
    category: '校园动态',
    title: '2026 级新生入学指南发布',
    date: '12-12',
    summary: '报到流程、宿舍安排与校园卡使用说明一次看懂。',
    image: '/images/campus-study.jpg',
    route: '/campus?news=n1',
  },
  {
    id: 'n2',
    category: '招生资讯',
    title: '校园开放日预约通道即将开启',
    date: '12-08',
    summary: '走进实验室与实训中心，近距离感受专业课堂。',
    image: '/images/campus-hero.jpg',
    route: '/campus?news=n2',
  },
  {
    id: 'n3',
    category: '科技竞赛',
    title: '学生团队获智能车竞赛一等奖',
    date: '12-02',
    summary: '跨学科协作完成自动驾驶算法与控制系统设计。',
    image: '/images/news-lab.jpg',
    route: '/campus?news=n3',
  },
]

export function getCampusAreaById(id: string): CampusArea | undefined {
  return CAMPUS_AREAS.find((area) => area.id === id)
}
