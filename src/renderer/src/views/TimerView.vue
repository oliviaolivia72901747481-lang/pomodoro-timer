<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useTimerStore } from '@/stores/timer'
import { useTaskStore } from '@/stores/task'
import { useTimer } from '@/composables/useTimer'
import TimerCircle from '@/components/Timer/TimerCircle.vue'
import TimerControls from '@/components/Timer/TimerControls.vue'
import TimerSettings from '@/components/Timer/TimerSettings.vue'

const timerStore = useTimerStore()
const taskStore = useTaskStore()
const { start, pause, reset, skip } = useTimer()

const isBusy = computed(() => timerStore.status === 'running')

const selectedTaskLabel = computed(() => {
  if (!timerStore.activeTaskId) return null
  return taskStore.taskById(timerStore.activeTaskId)?.title ?? null
})

function handleKeydown(e: KeyboardEvent) {
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

  switch (e.code) {
    case 'Space':
      e.preventDefault()
      if (timerStore.status === 'running') {
        pause()
      } else {
        start()
      }
      break
    case 'KeyR':
      e.preventDefault()
      reset()
      break
    case 'KeyS':
      if (!e.ctrlKey && !e.metaKey) {
        e.preventDefault()
        skip()
      }
      break
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <div class="timer-view">
    <!-- Active task indicator -->
    <div class="active-task" v-if="selectedTaskLabel">
      <span class="task-dot">●</span>
      <span class="task-name">{{ selectedTaskLabel }}</span>
    </div>

    <!-- Progress circle -->
    <TimerCircle
      :progress="timerStore.progress"
      :phase="timerStore.phase"
      :formatted-time="timerStore.formattedTime"
    />

    <!-- Controls -->
    <TimerControls
      :phase="timerStore.phase"
      :status="timerStore.status"
      @start="start"
      @pause="pause"
      @reset="reset"
      @skip="skip"
    />

    <!-- Session counter -->
    <div class="session-counter" v-if="timerStore.completedFocusSessions > 0">
      已完成 <strong>{{ timerStore.completedFocusSessions }}</strong> 个番茄
    </div>

    <!-- Settings -->
    <TimerSettings
      :settings="timerStore.settings"
      :disabled="isBusy"
      @update="timerStore.updateSettings($event)"
    />

    <!-- Shortcut hints -->
    <div class="shortcut-hints">
      <span class="hint"><kbd>Space</kbd> 开始/暂停</span>
      <span class="hint"><kbd>R</kbd> 重置</span>
      <span class="hint"><kbd>S</kbd> 跳过</span>
    </div>
  </div>
</template>

<style scoped>
.timer-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: var(--spacing-lg);
}

.active-task {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: var(--spacing-lg);
  padding: 8px 18px;
  background: rgba(124, 111, 247, 0.08);
  border: 1px solid rgba(124, 111, 247, 0.15);
  border-radius: var(--radius-full);
  font-size: 0.8rem;
}

.task-dot {
  color: var(--color-accent);
  font-size: 0.5rem;
}

.task-name {
  color: var(--color-text-primary);
  font-weight: 500;
}

.session-counter {
  margin-top: 12px;
  font-size: 0.78rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.session-counter strong {
  color: var(--color-accent-light);
  font-weight: 700;
}

.shortcut-hints {
  display: flex;
  gap: 16px;
  margin-top: var(--spacing-lg);
  font-size: 0.68rem;
  color: var(--color-text-muted);
  opacity: 0.6;
}

.hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

kbd {
  display: inline-block;
  padding: 1px 6px;
  background: rgba(255,255,255,0.06);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  font-size: 0.65rem;
  font-family: inherit;
  color: var(--color-text-muted);
}
</style>
