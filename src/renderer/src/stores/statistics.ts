import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import type { PomodoroRecord } from '@/types/statistics'

interface StatisticsState {
  records: PomodoroRecord[]
}

export const useStatisticsStore = defineStore('statistics', {
  state: (): StatisticsState => ({
    records: []
  }),

  getters: {
    todayPomodoros(): number {
      const today = new Date().toISOString().slice(0, 10)
      return this.records.filter(
        (r) => r.type === 'focus' && r.completedAt.slice(0, 10) === today
      ).length
    },

    todayFocusMinutes(): number {
      const today = new Date().toISOString().slice(0, 10)
      return this.records
        .filter((r) => r.type === 'focus' && r.completedAt.slice(0, 10) === today)
        .reduce((sum, r) => sum + r.durationMinutes, 0)
    },

    weekPomodoros(): number {
      const now = new Date()
      const startOfWeek = new Date(now)
      startOfWeek.setDate(now.getDate() - now.getDay() + 1)
      startOfWeek.setHours(0, 0, 0, 0)
      return this.records.filter(
        (r) => r.type === 'focus' && new Date(r.completedAt) >= startOfWeek
      ).length
    },

    weekFocusMinutes(): number {
      const now = new Date()
      const startOfWeek = new Date(now)
      startOfWeek.setDate(now.getDate() - now.getDay() + 1)
      startOfWeek.setHours(0, 0, 0, 0)
      return this.records
        .filter((r) => r.type === 'focus' && new Date(r.completedAt) >= startOfWeek)
        .reduce((sum, r) => sum + r.durationMinutes, 0)
    },

    totalPomodoros(): number {
      return this.records.filter((r) => r.type === 'focus').length
    },

    totalFocusHours(): number {
      const totalMin = this.records
        .filter((r) => r.type === 'focus')
        .reduce((sum, r) => sum + r.durationMinutes, 0)
      return Math.round((totalMin / 60) * 10) / 10
    },

    recordsByDate(): { date: string; records: PomodoroRecord[] }[] {
      const groups = new Map<string, PomodoroRecord[]>()
      for (const record of this.records) {
        const dateKey = record.completedAt.slice(0, 10)
        const group = groups.get(dateKey) ?? []
        group.push(record)
        groups.set(dateKey, group)
      }
      return Array.from(groups.entries())
        .map(([date, records]) => ({ date, records }))
        .sort((a, b) => b.date.localeCompare(a.date))
    }
  },

  actions: {
    addRecord(record: Omit<PomodoroRecord, 'id'>) {
      this.records.push({ id: uuidv4(), ...record })
      this.persist()
    },

    clearHistory() {
      this.records = []
      this.persist()
    },

    persist() {
      try {
        window.api.storeSet('pomodoroRecords', JSON.parse(JSON.stringify(this.records)))
      } catch {
        // IPC not available
      }
    },

    async loadFromStorage() {
      try {
        const data = await window.api.storeGet('pomodoroRecords')
        if (Array.isArray(data)) {
          this.records = data
        }
      } catch {
        // IPC not available
      }
    }
  }
})
