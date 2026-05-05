<script setup lang="ts">
import type { TimerPhase, TimerStatus } from '@/types/timer'

defineProps<{
  phase: TimerPhase
  status: TimerStatus
}>()

const emit = defineEmits<{
  start: []
  pause: []
  reset: []
  skip: []
}>()
</script>

<template>
  <div class="timer-controls">
    <!-- Primary action -->
    <button
      v-if="status !== 'running'"
      class="btn-primary"
      :class="phase === 'idle' ? 'btn-primary--start' : 'btn-primary--resume'"
      @click="emit('start')"
    >
      <span class="btn-icon">{{ phase === 'idle' ? '▶' : '▶' }}</span>
      {{ phase === 'idle' ? '开始专注' : '继续' }}
    </button>

    <button
      v-else
      class="btn-primary btn-primary--pause"
      @click="emit('pause')"
    >
      <span class="btn-icon">⏸</span>
      暂停
    </button>

    <!-- Secondary row -->
    <div class="controls-secondary">
      <button
        class="btn-secondary"
        @click="emit('reset')"
        :disabled="phase === 'idle'"
      >
        <span class="btn-icon-sm">↺</span>
        重置
      </button>
      <button
        class="btn-secondary"
        @click="emit('skip')"
        :disabled="phase === 'idle'"
      >
        <span class="btn-icon-sm">⏭</span>
        跳过
      </button>
    </div>
  </div>
</template>

<style scoped>
.timer-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: var(--spacing-lg);
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 40px;
  border-radius: var(--radius-lg);
  font-size: 1rem;
  font-weight: 700;
  color: white;
  letter-spacing: 0.02em;
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-lg);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-primary--start {
  background: linear-gradient(135deg, var(--color-accent), #9b8cf7);
}

.btn-primary--start:hover {
  background: linear-gradient(135deg, var(--color-accent-hover), #a99cf7);
}

.btn-primary--resume {
  background: linear-gradient(135deg, var(--color-accent), #9b8cf7);
}

.btn-primary--pause {
  background: linear-gradient(135deg, #f5a623, #f7b84e);
}

.btn-primary--pause:hover {
  background: linear-gradient(135deg, #f39c12, #f5a623);
}

.btn-icon {
  font-size: 0.9rem;
}

.controls-secondary {
  display: flex;
  gap: var(--spacing-sm);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 8px 20px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.04);
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid var(--color-border);
}

.btn-secondary:hover:not(:disabled) {
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-text-primary);
  border-color: var(--color-border-light);
}

.btn-secondary:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.btn-icon-sm {
  font-size: 0.7rem;
}
</style>
