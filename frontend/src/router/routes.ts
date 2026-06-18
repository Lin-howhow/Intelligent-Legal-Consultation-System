import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('../layout/BasicLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('../views/home/Home.vue') },
      { path: 'qa', name: 'QaChat', component: () => import('../views/qa/QaChat.vue'), meta: { requiresAuth: true } },
      { path: 'knowledge', name: 'KnowledgeSearch', component: () => import('../views/knowledge/KnowledgeSearch.vue'), meta: { requiresAuth: true } },
      { path: 'knowledge/law/:id', name: 'LawDetail', component: () => import('../views/knowledge/LawDetail.vue'), meta: { requiresAuth: true } },
      { path: 'knowledge/case/:id', name: 'CaseDetail', component: () => import('../views/knowledge/CaseDetail.vue'), meta: { requiresAuth: true } },
      { path: 'cases/similarity', name: 'CaseSimilarity', component: () => import('../views/cases/CaseSimilarity.vue'), meta: { requiresAuth: true } },
      { path: 'documents/create', name: 'DocumentCreate', component: () => import('../views/documents/DocumentCreate.vue'), meta: { requiresAuth: true } },
      { path: 'documents/my', name: 'MyDocuments', component: () => import('../views/documents/MyDocuments.vue'), meta: { requiresAuth: true } },
      { path: 'records', name: 'RecordCenter', component: () => import('../views/records/RecordCenter.vue'), meta: { requiresAuth: true } },
      { path: 'profile', name: 'Profile', component: () => import('../views/profile/Profile.vue'), meta: { requiresAuth: true } },
    ],
  },
  {
    path: '/',
    component: () => import('../layout/AuthLayout.vue'),
    children: [
      { path: 'login', name: 'Login', component: () => import('../views/auth/Login.vue') },
      { path: 'register', name: 'Register', component: () => import('../views/auth/Register.vue') },
    ],
  },
  {
    path: '/admin',
    component: () => import('../layout/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'ADMIN' },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', name: 'AdminDashboard', component: () => import('../views/admin/Dashboard.vue') },
      { path: 'users', name: 'AdminUsers', component: () => import('../views/admin/UserManage.vue') },
      { path: 'laws', name: 'AdminLaws', component: () => import('../views/admin/LawManage.vue') },
      { path: 'cases', name: 'AdminCases', component: () => import('../views/admin/CaseManage.vue') },
      { path: 'templates', name: 'AdminTemplates', component: () => import('../views/admin/TemplateManage.vue') },
    ],
  },
]
