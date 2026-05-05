<script setup lang="ts">
import { computed } from 'vue'
import type { TimerPhase } from '@/types/timer'

const props = defineProps<{
  phase: TimerPhase
}>()

const config = computed(() => {
  switch (props.phase) {
    case 'focus':
      return { label: '专注中', dot: '#ff6b6b', bg: 'rgba(255,107,107,0.12)' }
    case 'shortBreak':
      return { label: '短休息', dot: '#51cf66', bg: 'rgba(81,207,102,0.12)' }
    case 'longBreak':
      return { label: '长休息', dot: '#51cf66', bg: 'rgba(81,207,102,0.12)' }
    default:
      return { label: '空闲', dot: '#9d9dbb', bg: 'rgba(157,157,187,0.1)' }
  }
})
</script>

<template>
  <span class="status-badge" :style="{ background: config.bg }">
    <span class="status-dot" :style="{ background: config.dot }" />
    {{ config.label }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: var(--color-text-secondary);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
</style>
