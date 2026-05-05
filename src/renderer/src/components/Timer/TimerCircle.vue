<script setup lang="ts">
import { computed } from 'vue'
import type { TimerPhase } from '@/types/timer'

const props = defineProps<{
  progress: number
  phase: TimerPhase
  formattedTime: string
}>()

const circumference = 2 * Math.PI * 85

const dashOffset = computed(() => {
  return circumference * (1 - props.progress)
})

const phaseColor = computed(() => {
  switch (props.phase) {
    case 'focus': return '#ff6b6b'
    case 'shortBreak':
    case 'longBreak': return '#51cf66'
    default: return '#5e5e7a'
  }
})

const glowColor = computed(() => {
  switch (props.phase) {
    case 'focus': return 'rgba(255,107,107,0.25)'
    case 'shortBreak':
    case 'longBreak': return 'rgba(81,207,102,0.25)'
    default: return 'rgba(124,111,247,0.15)'
  }
})

const phaseLabel = computed(() => {
  switch (props.phase) {
    case 'focus': return '专注中'
    case 'shortBreak': return '短休息'
    case 'longBreak': return '长休息'
    default: return '准备开始'
  }
})
</script>

<template>
  <div class="timer-circle-wrapper">
    <svg viewBox="0 0 200 200" class="timer-circle">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Background ring -->
      <circle
        cx="100" cy="100" r="85"
        class="bg-ring"
        fill="none"
        stroke="currentColor"
        stroke-width="6"
        opacity="0.06"
      />

      <!-- Progress ring with glow -->
      <circle
        cx="100" cy="100" r="85"
        class="progress-ring"
        fill="none"
        :stroke="phaseColor"
        stroke-width="6"
        stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        transform="rotate(-90 100 100)"
        filter="url(#glow)"
      />

      <!-- Time -->
      <text
        x="100" y="92"
        text-anchor="middle"
        dominant-baseline="central"
        class="time-text"
      >
        {{ formattedTime }}
      </text>

      <!-- Phase label -->
      <text
        x="100" y="128"
        text-anchor="middle"
        class="phase-label"
      >
        {{ phaseLabel }}
      </text>
    </svg>

    <!-- Outer glow -->
    <div
      class="outer-glow"
      :style="{ background: glowColor }"
      v-if="phase !== 'idle'"
    />
  </div>
</template>

<style scoped>
.timer-circle-wrapper {
  position: relative;
  width: 280px;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.timer-circle {
  width: 100%;
  height: 100%;
  position: relative;
  z-index: 2;
  filter: drop-shadow(0 4px 24px rgba(0, 0, 0, 0.4));
}

.progress-ring {
  transition: stroke-dashoffset 0.4s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease;
}

.time-text {
  font-size: 2.8rem;
  font-weight: 800;
  fill: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.03em;
}

.phase-label {
  font-size: 0.8rem;
  font-weight: 500;
  fill: var(--color-text-secondary);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.outer-glow {
  position: absolute;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.7;
  z-index: 1;
  pointer-events: none;
  transition: background 0.5s ease;
}
</style>
