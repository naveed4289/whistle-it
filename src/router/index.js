

import { createRouter, createWebHistory } from 'vue-router'

// Async import routes
const Home = () => import('@/pages/Home.vue')
const Register = () => import('@/pages/authentication/Register.vue')
const Login = () => import('@/pages/authentication/Login.vue')
const Forgot = () => import('@/pages/authentication/Forgot.vue')
const ResetPassword = () => import('@/pages/authentication/ResetPassword.vue')
const HelloWorld = () => import('@/components/HelloWorld.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/forgot-password',
    name: 'Forgot',
    component: Forgot,
  },
  {
    path: '/reset-password',
    name: 'Reset',
    component: ResetPassword,
  },
  {
    path: '/abort',
    name: 'Abort',
    component: HelloWorld,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
