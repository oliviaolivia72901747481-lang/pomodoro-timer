import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import { useTimerStore } from './timer'
import type { Task } from '@/types/task'

interface TaskState {
  tasks: Task[]
  editingTaskId: string | null
}

export const useTaskStore = defineStore('task', {
  state: (): TaskState => ({
    tasks: [],
    editingTaskId: null
  }),

  getters: {
    incompleteTasks: (state) => state.tasks.filter((t) => !t.isCompleted),
    completedTasks: (state) => state.tasks.filter((t) => t.isCompleted),
    taskById: (state) => (id: string) => state.tasks.find((t) => t.id === id),
    selectedTask(): Task | null {
      const timerStore = useTimerStore()
      if (!timerStore.activeTaskId) return null
      return this.tasks.find((t) => t.id === timerStore.activeTaskId) ?? null
    }
  },

  actions: {
    addTask(title: string, description?: string, estimatedPomodoros?: number) {
      const now = new Date().toISOString()
      const task: Task = {
        id: uuidv4(),
        title,
        description,
        completedPomodoros: 0,
        estimatedPomodoros,
        isCompleted: false,
        createdAt: now,
        updatedAt: now
      }
      this.tasks.unshift(task)
      this.persist()
    },

    updateTask(id: string, changes: Partial<Omit<Task, 'id' | 'createdAt'>>) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return
      Object.assign(task, changes, { updatedAt: new Date().toISOString() })
      this.persist()
    },

    deleteTask(id: string) {
      this.tasks = this.tasks.filter((t) => t.id !== id)
      const timerStore = useTimerStore()
      if (timerStore.activeTaskId === id) {
        timerStore.setActiveTask(null)
      }
      this.persist()
    },

    toggleTaskComplete(id: string) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return
      task.isCompleted = !task.isCompleted
      task.updatedAt = new Date().toISOString()
      this.persist()
    },

    incrementPomodoro(id: string) {
      const task = this.tasks.find((t) => t.id === id)
      if (!task) return
      task.completedPomodoros++
      task.updatedAt = new Date().toISOString()
      this.persist()
    },

    persist() {
      try {
        window.api.storeSet('tasks', JSON.parse(JSON.stringify(this.tasks)))
      } catch {
        // IPC not available during initial render
      }
    },

    async loadFromStorage() {
      try {
        const data = await window.api.storeGet('tasks')
        if (Array.isArray(data)) {
          this.tasks = data
        }
      } catch {
        // IPC not available
      }
    }
  }
})
