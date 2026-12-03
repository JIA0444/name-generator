import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('@/views/Home.vue'), meta: { title: '首页' } },
  { path: '/baby', name: 'BabyName', component: () => import('@/views/BabyName.vue'), meta: { title: '宝宝起名' } },
  { path: '/company', name: 'CompanyName', component: () => import('@/views/CompanyName.vue'), meta: { title: '公司起名' } },
  { path: '/shop', name: 'ShopName', component: () => import('@/views/ShopName.vue'), meta: { title: '店铺起名' } },
  { path: '/nickname', name: 'Nickname', component: () => import('@/views/Nickname.vue'), meta: { title: '网名生成' } },
  { path: '/pet', name: 'PetName', component: () => import('@/views/PetName.vue'), meta: { title: '宠物起名' } },
  { path: '/english', name: 'EnglishName', component: () => import('@/views/EnglishName.vue'), meta: { title: '英文起名' } },
  { path: '/result', name: 'Result', component: () => import('@/views/Result.vue'), meta: { title: '起名结果' } },
  { path: '/detail', name: 'Detail', component: () => import('@/views/Detail.vue'), meta: { title: '名字详情' } },
  { path: '/favorites', name: 'Favorites', component: () => import('@/views/Favorites.vue'), meta: { title: '我的收藏' } },
  { path: '/history', name: 'History', component: () => import('@/views/History.vue'), meta: { title: '历史记录' } },
  { path: '/compare', name: 'Compare', component: () => import('@/views/Compare.vue'), meta: { title: '名字对比' } },
  { path: '/login', name: 'Login', component: () => import('@/views/Login.vue'), meta: { title: '登录' } },
  { path: '/admin', name: 'Admin', component: () => import('@/views/Admin.vue'), meta: { title: '后台管理' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.afterEach((to) => {
  document.title = `${to.meta.title || '名有灵犀'} · 名有灵犀`
})

export default router
