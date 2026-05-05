export type RecordType = 'focus'

export interface PomodoroRecord {
  id: string
  type: RecordType
  taskId: string | null
  taskTitle: string | null
  durationMinutes: number
  completedAt: string
}
