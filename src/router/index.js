import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Layout from '../views/Layout.vue'
import UserList from '../views/UserList.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    component: Login
  },
  {
    path: '/admin',
    component: Layout,
    children: [
      {
        path: 'userList',
        component: UserList
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫（简易权限：未登录禁止进入首页）
router.beforeEach((to, from, next) => {
  // 从localStorage获取token
  const token = localStorage.getItem('token')
  // 目标路径不是登录页，且没有token，就跳登录
  if (to.path !== '/login') {
    if (!token) {
      ElMessage.warning('请先登录')
      next('/login')
    } else {
      next()
    }
  } else {
    // 已经登录的用户访问登录页，直接跳首页
    if (token) {
      next('/admin/userList')
    } else {
      next()
    }
  }
})

export default router