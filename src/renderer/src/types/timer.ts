export type TimerPhase = 'idle' | 'focus' | 'shortBreak' | 'longBreak'
export type TimerStatus = 'stopped' | 'running' | 'paused'

export interface TimerSettings {
  focusDuration: number
  shortBreakDuration: number
  longBreakDuration: number
  longBreakInterval: number
  autoStartBreaks: boolean
  autoStartFocus: boolean
}
