export interface Task {
  id: string
  title: string
  description?: string
  completedPomodoros: number
  estimatedPomodoros?: number
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}
