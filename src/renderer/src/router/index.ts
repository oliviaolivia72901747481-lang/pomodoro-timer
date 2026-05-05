import { createRouter, createWebHashHistory } from 'vue-router'
import TimerView from '@/views/TimerView.vue'
import TasksView from '@/views/TasksView.vue'
import StatisticsView from '@/views/StatisticsView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'timer', component: TimerView },
    { path: '/tasks', name: 'tasks', component: TasksView },
    { path: '/statistics', name: 'statistics', component: StatisticsView }
  ]
})

export default router
