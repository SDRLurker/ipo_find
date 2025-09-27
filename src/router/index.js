import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/rules' },
  { path: '/rules', component: () => import('../views/RulesMain.vue') },
  { path: '/types', component: () => import('../views/TypesMain.vue') },
  { path: '/lockup', component: () => import('../views/LockupRange.vue') },
  { path: '/free', component: () => import('../views/FreeRange.vue') },  
  { path: '/number', component: () => import('../views/NumberRange.vue') },
  { path: '/rate', component: () => import('../views/RateRange.vue') },
  { path: '/inst', component: () => import('../views/InstRange.vue') },
  { path: '/indiv', component: () => import('../views/IndivRange.vue') },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
})
