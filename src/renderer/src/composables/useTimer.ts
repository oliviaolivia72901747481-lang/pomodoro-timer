import { onUnmounted } from 'vue'
import { useTimerStore } from '@/stores/timer'
import { useTaskStore } from '@/stores/task'
import { useStatisticsStore } from '@/stores/statistics'
import { useAudio } from '@/composables/useAudio'

let unsubscribeTick: (() => void) | null = null

export function useTimer() {
  const timerStore = useTimerStore()
  const taskStore = useTaskStore()
  const statisticsStore = useStatisticsStore()
  const audio = useAudio()

  function startTickListener() {
    if (unsubscribeTick) return
    unsubscribeTick = window.api.onTimerTick(() => {
      const result = timerStore.tick()
      if (result === 'phase-complete') {
        handlePhaseComplete()
      }
      // Update tray tooltip every second
      window.api.updateTrayDisplay(timerStore.phase, timerStore.remainingSeconds)
    })
  }

  function stopTickListener() {
    unsubscribeTick?.()
    unsubscribeTick = null
  }

  function handlePhaseComplete() {
    // Record completed focus session
    if (timerStore.phase === 'focus') {
      const task = taskStore.selectedTask
      statisticsStore.addRecord({
        type: 'focus',
        taskId: timerStore.activeTaskId,
        taskTitle: task?.title ?? null,
        durationMinutes: timerStore.settings.focusDuration,
        completedAt: new Date().toISOString()
      })

      // Increment task pomodoro count
      if (timerStore.activeTaskId) {
        taskStore.incrementPomodoro(timerStore.activeTaskId)
      }

      window.api.showNotification(
        '番茄钟完成!',
        `专注 ${timerStore.settings.focusDuration} 分钟完成，休息一下吧。`
      )
      audio.playFocusEnd()
    } else {
      window.api.showNotification(
        '休息结束',
        '准备开始新的番茄钟!'
      )
      audio.playBreakEnd()
    }

    // Transition to next phase
    timerStore.transitionToNextPhase()

    // Auto-start or stop
    if (timerStore.settings.autoStartBreaks || timerStore.settings.autoStartFocus) {
      window.api.startTimerTick()
    } else {
      window.api.stopTimerTick()
      timerStore.status = 'stopped'
    }
  }

  function start() {
    if (timerStore.phase === 'idle') {
      timerStore.startFocus()
    } else {
      timerStore.resume()
    }
    startTickListener()
    window.api.startTimerTick()
    window.api.updateTrayDisplay(timerStore.phase, timerStore.remainingSeconds)
  }

  function pause() {
    timerStore.pause()
    window.api.stopTimerTick()
  }

  function reset() {
    timerStore.reset()
    stopTickListener()
    window.api.stopTimerTick()
    window.api.updateTrayDisplay('idle', timerStore.settings.focusDuration * 60)
  }

  function skip() {
    handlePhaseComplete()
  }

  // Listen for tray reset command
  let unsubscribeTrayReset: (() => void) | null = null
  try {
    unsubscribeTrayReset = window.api.onTrayResetTimer(() => {
      reset()
    })
  } catch {
    // IPC may not be available
  }

  onUnmounted(() => {
    stopTickListener()
    unsubscribeTrayReset?.()
  })

  return {
    start,
    pause,
    reset,
    skip
  }
}
