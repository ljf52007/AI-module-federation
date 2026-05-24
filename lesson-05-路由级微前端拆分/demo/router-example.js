import { defineAsyncComponent } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'

const UserListPage = defineAsyncComponent(() => import('remoteUser/UserListPage'))
const OrderListPage = defineAsyncComponent(() => import('remoteOrder/OrderListPage'))

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/user/list' },
    { path: '/user/list', component: UserListPage },
    { path: '/order/list', component: OrderListPage }
  ]
})
