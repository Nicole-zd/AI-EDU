import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import HomeView from '@/views/home/HomeView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: DefaultLayout,
    children: [
      { path: '', name: 'home', component: HomeView, meta: { title: '首页' } },
      {
        path: 'school',
        name: 'school',
        component: () => import('@/views/school/SchoolView.vue'),
        meta: { title: '学校概况', wide: true },
      },
      {
        path: 'colleges',
        name: 'colleges',
        component: () => import('@/views/colleges/CollegesView.vue'),
        meta: { title: '学院列表', wide: true },
      },
      {
        path: 'colleges/:collegeId',
        name: 'college-detail',
        component: () => import('@/views/colleges/CollegeDetailView.vue'),
        meta: { title: '学院详情', wide: true },
      },
      {
        path: 'majors',
        name: 'majors',
        component: () => import('@/views/majors/MajorsView.vue'),
        meta: { title: '专业探索', wide: true },
      },
      {
        path: 'majors/:majorId',
        name: 'major-detail',
        component: () => import('@/views/majors/MajorDetailView.vue'),
        meta: { title: '专业详情', wide: true },
      },
      {
        path: 'major-compare',
        name: 'major-compare',
        component: () => import('@/views/majors/MajorCompareView.vue'),
        meta: { title: '专业对比', wide: true },
      },
      {
        path: 'teachers',
        name: 'teachers',
        component: () => import('@/views/teachers/TeachersView.vue'),
        meta: { title: '师资力量' },
      },
      {
        path: 'admission',
        name: 'admission-policies',
        component: () => import('@/views/admissions/AdmissionPoliciesView.vue'),
        meta: { title: '招生政策', wide: true },
      },
      {
        path: 'admission/plans',
        name: 'admission-plans',
        component: () => import('@/views/admissions/AdmissionPlansView.vue'),
        meta: { title: '招生计划', wide: true },
      },
      {
        path: 'admission/scores',
        name: 'admission-scores',
        component: () => import('@/views/admissions/AdmissionScoresView.vue'),
        meta: { title: '历年录取', wide: true },
      },
      {
        path: 'admissions',
        name: 'admissions',
        component: () => import('@/views/admissions/AdmissionPoliciesView.vue'),
        meta: { title: '招生政策', wide: true },
      },
      {
        path: 'admissions/plans',
        name: 'admission-plans-legacy',
        component: () => import('@/views/admissions/AdmissionPlansView.vue'),
        meta: { title: '招生计划', wide: true },
      },
      {
        path: 'admissions/scores',
        name: 'admission-scores-legacy',
        component: () => import('@/views/admissions/AdmissionScoresView.vue'),
        meta: { title: '历年录取', wide: true },
      },
      {
        path: 'freshman',
        name: 'freshman',
        component: () => import('@/views/freshman/FreshmanView.vue'),
        meta: { title: '新生入学' },
      },
      {
        path: 'campus',
        name: 'campus',
        component: () => import('@/views/campus/CampusView.vue'),
        meta: { title: '校园全景', wide: true },
      },
      {
        path: 'ai',
        name: 'ai',
        component: () => import('@/views/ai/AiView.vue'),
        meta: { title: 'AI校园顾问' },
      },
      {
        path: 'user',
        name: 'user',
        component: () => import('@/views/user/UserView.vue'),
        meta: { title: '个人中心' },
      },
      {
        path: ':pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/error/NotFoundView.vue'),
        meta: { title: '页面未找到' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  const title = to.meta.title as string | undefined
  document.title = title ? `${title} · 智校AI` : '智校AI'
})

export default router
