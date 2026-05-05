<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useTimerStore } from '@/stores/timer'
import { useTaskStore } from '@/stores/task'
import { useStatisticsStore } from '@/stores/statistics'
import type { TimerSettings } from '@/types/timer'
import AppHeader from '@/components/common/AppHeader.vue'

const timerStore = useTimerStore()
const taskStore = useTaskStore()
const statisticsStore = useStatisticsStore()

onMounted(async () => {
  // Load stored data
  await Promise.all([
    taskStore.loadFromStorage(),
    statisticsStore.loadFromStorage()
  ])

  // Load timer settings
  try {
    const settings = await window.api.storeGet('timerSettings')
    if (settings) {
      timerStore.updateSettings(settings as Partial<TimerSettings>)
    }
  } catch {
    // IPC may not be available
  }
})

// Persist timer settings on change
watch(
  () => timerStore.settings,
  (settings) => {
    try {
      window.api.storeSet('timerSettings', JSON.parse(JSON.stringify(settings)))
    } catch {
      // IPC may not be available
    }
  },
  { deep: true }
)

// Restore always-on-top preference
onMounted(async () => {
  try {
    const flag = await window.api.getAlwaysOnTop()
    if (flag) {
      // Flag already applied at window creation; UI can reflect it
    }
  } catch {
    // IPC may not be available
  }
})
</script>

<template>
  <div class="app-container">
    <AppHeader />
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--color-bg-primary);
  color: var(--color-text-primary);
}

.app-main {
  flex: 1;
  overflow-y: auto;
  padding: var(--spacing-md);
}
</style>
