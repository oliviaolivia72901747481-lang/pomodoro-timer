import { defineStore } from 'pinia'
import type { TimerPhase, TimerStatus, TimerSettings } from '@/types/timer'

interface TimerState {
  settings: TimerSettings
  phase: TimerPhase
  status: TimerStatus
  remainingSeconds: number
  totalSessionSeconds: number
  completedFocusSessions: number
  activeTaskId: string | null
  sessionStartedAt: string | null
}

const defaultSettings: TimerSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartFocus: false
}

export const useTimerStore = defineStore('timer', {
  state: (): TimerState => ({
    settings: { ...defaultSettings },
    phase: 'idle',
    status: 'stopped',
    remainingSeconds: 25 * 60,
    totalSessionSeconds: 25 * 60,
    completedFocusSessions: 0,
    activeTaskId: null,
    sessionStartedAt: null
  }),

  getters: {
    isRunning: (state) => state.status === 'running',
    progress: (state) => {
      if (state.totalSessionSeconds === 0) return 0
      return (state.totalSessionSeconds - state.remainingSeconds) / state.totalSessionSeconds
    },
    formattedTime: (state) => {
      const mins = Math.floor(state.remainingSeconds / 60)
      const secs = state.remainingSeconds % 60
      return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    },
    nextPhase: (state): TimerPhase => {
      if (state.phase === 'focus') {
        const next = state.completedFocusSessions + 1
        return next % state.settings.longBreakInterval === 0 ? 'longBreak' : 'shortBreak'
      }
      return 'focus'
    }
  },

  actions: {
    startFocus() {
      this.phase = 'focus'
      this.remainingSeconds = this.settings.focusDuration * 60
      this.totalSessionSeconds = this.remainingSeconds
      this.status = 'running'
      this.sessionStartedAt = new Date().toISOString()
    },

    resume() {
      this.status = 'running'
    },

    pause() {
      this.status = 'paused'
    },

    reset() {
      this.status = 'stopped'
      this.phase = 'idle'
      this.remainingSeconds = this.settings.focusDuration * 60
      this.totalSessionSeconds = this.remainingSeconds
      this.completedFocusSessions = 0
      this.activeTaskId = null
      this.sessionStartedAt = null
    },

    tick(): 'continue' | 'phase-complete' {
      if (this.status !== 'running') return 'continue'
      if (this.remainingSeconds > 0) {
        this.remainingSeconds--
        return 'continue'
      }
      if (this.phase === 'focus') {
        this.completedFocusSessions++
      }
      return 'phase-complete'
    },

    transitionToNextPhase() {
      const next = this.nextPhase
      this.phase = next
      if (next === 'focus') {
        this.remainingSeconds = this.settings.focusDuration * 60
      } else if (next === 'shortBreak') {
        this.remainingSeconds = this.settings.shortBreakDuration * 60
      } else {
        this.remainingSeconds = this.settings.longBreakDuration * 60
      }
      this.totalSessionSeconds = this.remainingSeconds
      this.sessionStartedAt = new Date().toISOString()
    },

    skipPhase() {
      this.remainingSeconds = 0
      this.transitionToNextPhase()
    },

    updateSettings(partial: Partial<TimerSettings>) {
      Object.assign(this.settings, partial)
      if (this.phase === 'idle') {
        this.remainingSeconds = this.settings.focusDuration * 60
        this.totalSessionSeconds = this.remainingSeconds
      }
    },

    setActiveTask(taskId: string | null) {
      this.activeTaskId = taskId
    }
  }
})
