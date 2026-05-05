<script setup lang="ts">
import type { TimerSettings } from '@/types/timer'

const props = defineProps<{
  settings: TimerSettings
  disabled: boolean
}>()

const emit = defineEmits<{
  update: [partial: Partial<TimerSettings>]
}>()

function update<K extends keyof TimerSettings>(key: K, value: TimerSettings[K]) {
  emit('update', { [key]: value })
}

function onSliderInput(key: keyof TimerSettings, event: Event) {
  const target = event.target as HTMLInputElement
  update(key, Number(target.value))
}
</script>

<template>
  <details class="timer-settings">
    <summary class="settings-toggle">⚙ 设置</summary>
    <div class="settings-panel">
      <div class="setting-item">
        <div class="setting-label">
          <span>专注时长</span>
          <span class="setting-value">{{ settings.focusDuration }} 分钟</span>
        </div>
        <div class="slider-track">
          <input
            type="range"
            min="5" max="60" step="5"
            :value="settings.focusDuration"
            :disabled="disabled"
            @input="onSliderInput('focusDuration', $event)"
          />
          <div class="slider-fill" :style="{ width: ((settings.focusDuration - 5) / 55 * 100) + '%' }" />
        </div>
      </div>

      <div class="setting-item">
        <div class="setting-label">
          <span>短休息</span>
          <span class="setting-value">{{ settings.shortBreakDuration }} 分钟</span>
        </div>
        <div class="slider-track">
          <input
            type="range"
            min="1" max="15" step="1"
            :value="settings.shortBreakDuration"
            :disabled="disabled"
            @input="onSliderInput('shortBreakDuration', $event)"
          />
          <div class="slider-fill slider-fill--green" :style="{ width: ((settings.shortBreakDuration - 1) / 14 * 100) + '%' }" />
        </div>
      </div>

      <div class="setting-item">
        <div class="setting-label">
          <span>长休息</span>
          <span class="setting-value">{{ settings.longBreakDuration }} 分钟</span>
        </div>
        <div class="slider-track">
          <input
            type="range"
            min="5" max="45" step="5"
            :value="settings.longBreakDuration"
            :disabled="disabled"
            @input="onSliderInput('longBreakDuration', $event)"
          />
          <div class="slider-fill slider-fill--green" :style="{ width: ((settings.longBreakDuration - 5) / 40 * 100) + '%' }" />
        </div>
      </div>

      <div class="setting-item">
        <div class="setting-label">
          <span>长休息间隔</span>
          <span class="setting-value">每 {{ settings.longBreakInterval }} 个</span>
        </div>
        <div class="slider-track">
          <input
            type="range"
            min="2" max="6" step="1"
            :value="settings.longBreakInterval"
            :disabled="disabled"
            @input="onSliderInput('longBreakInterval', $event)"
          />
          <div class="slider-fill slider-fill--purple" :style="{ width: ((settings.longBreakInterval - 2) / 4 * 100) + '%' }" />
        </div>
      </div>

      <div class="divider" />

      <div class="setting-toggles">
        <label class="toggle-item">
          <span>自动开始休息</span>
          <label class="switch">
            <input
              type="checkbox"
              :checked="settings.autoStartBreaks"
              :disabled="disabled"
              @change="update('autoStartBreaks', ($event.target as HTMLInputElement).checked)"
            />
            <span class="switch-slider" />
          </label>
        </label>

        <label class="toggle-item">
          <span>自动开始专注</span>
          <label class="switch">
            <input
              type="checkbox"
              :checked="settings.autoStartFocus"
              :disabled="disabled"
              @change="update('autoStartFocus', ($event.target as HTMLInputElement).checked)"
            />
            <span class="switch-slider" />
          </label>
        </label>
      </div>
    </div>
  </details>
</template>

<style scoped>
.timer-settings {
  width: 100%;
  max-width: 340px;
  margin-top: var(--spacing-md);
  user-select: none;
}

.settings-toggle {
  cursor: pointer;
  text-align: center;
  color: var(--color-text-muted);
  font-size: 0.8rem;
  font-weight: 500;
  padding: 6px 0;
  border-radius: var(--radius-md);
  transition: color var(--transition-fast);
  list-style: none;
}

.settings-toggle::-webkit-details-marker {
  display: none;
}

.settings-toggle:hover {
  color: var(--color-text-secondary);
}

.settings-panel {
  background: var(--color-bg-card);
  backdrop-filter: blur(12px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--spacing-md);
  margin-top: var(--spacing-sm);
}

.setting-item {
  margin-bottom: 14px;
}

.setting-label {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  margin-bottom: 6px;
}

.setting-value {
  font-weight: 700;
  color: var(--color-accent-light);
  font-size: 0.75rem;
}

.slider-track {
  position: relative;
  height: 24px;
  display: flex;
  align-items: center;
}

.slider-track input[type="range"] {
  position: absolute;
  width: 100%;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: transparent;
  z-index: 2;
  cursor: pointer;
}

.slider-track input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: white;
  border: 2px solid var(--color-accent);
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.slider-track input[type="range"]::-webkit-slider-thumb:hover {
  transform: scale(1.15);
}

.slider-track input[type="range"]:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.slider-fill {
  position: absolute;
  height: 4px;
  background: var(--color-accent);
  border-radius: 2px;
  z-index: 1;
  pointer-events: none;
  transition: width var(--transition-normal);
}

.slider-fill--green {
  background: var(--color-break);
}

.slider-fill--purple {
  background: var(--color-accent-light);
}

.divider {
  height: 1px;
  background: var(--color-border);
  margin: 14px 0;
}

.setting-toggles {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.toggle-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  cursor: pointer;
}

/* Custom switch */
.switch {
  position: relative;
  display: inline-block;
  width: 40px;
  height: 22px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.switch-slider {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(255,255,255,0.08);
  border-radius: 22px;
  transition: all var(--transition-fast);
}

.switch-slider::before {
  content: '';
  position: absolute;
  height: 16px;
  width: 16px;
  left: 3px;
  bottom: 3px;
  background: white;
  border-radius: 50%;
  transition: transform var(--transition-fast);
}

.switch input:checked + .switch-slider {
  background: var(--color-accent);
}

.switch input:checked + .switch-slider::before {
  transform: translateX(18px);
}
</style>
