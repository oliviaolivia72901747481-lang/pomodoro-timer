<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTimerStore } from '@/stores/timer'
import StatusBadge from './StatusBadge.vue'

const timerStore = useTimerStore()
const alwaysOnTop = ref(false)

onMounted(async () => {
  try {
    alwaysOnTop.value = await window.api.getAlwaysOnTop()
  } catch {
    // IPC may not be available
  }
})

async function toggleAlwaysOnTop() {
  alwaysOnTop.value = !alwaysOnTop.value
  try {
    await window.api.setAlwaysOnTop(alwaysOnTop.value)
  } catch {
    // IPC may not be available
  }
}
</script>

<template>
  <header class="app-header">
    <div class="header-row">
      <div class="header-left">
        <span class="logo-icon">🍅</span>
        <h1 class="app-title">番茄钟</h1>
        <StatusBadge :phase="timerStore.phase" />
      </div>

      <button
        class="pin-btn"
        :class="{ 'pin-btn--active': alwaysOnTop }"
        @click="toggleAlwaysOnTop"
        :title="alwaysOnTop ? '取消置顶' : '窗口置顶'"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="17" x2="12" y2="22" />
          <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z" />
        </svg>
      </button>
    </div>

    <nav class="header-nav">
      <router-link to="/" class="nav-link" active-class="nav-link--active" exact>
        计时
      </router-link>
      <router-link to="/tasks" class="nav-link" active-class="nav-link--active">
        任务
      </router-link>
      <router-link to="/statistics" class="nav-link" active-class="nav-link--active">
        统计
      </router-link>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  padding: 14px var(--spacing-md) 10px;
  background: var(--color-bg-secondary);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--color-border);
  user-select: none;
  -webkit-app-region: drag;
}

.header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 1.2rem;
}

.app-title {
  font-size: 0.95rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: 0.02em;
}

.header-nav {
  display: flex;
  -webkit-app-region: no-drag;
  background: rgba(255, 255, 255, 0.03);
  border-radius: var(--radius-md);
  padding: 3px;
}

.nav-link {
  flex: 1;
  padding: 5px 0;
  border-radius: var(--radius-sm);
  text-decoration: none;
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  text-align: center;
  transition: all var(--transition-normal);
  position: relative;
}

.nav-link:hover {
  color: var(--color-text-primary);
}

.nav-link--active {
  background: var(--color-accent);
  color: white;
  box-shadow: 0 2px 8px rgba(124, 111, 247, 0.35);
}

.pin-btn {
  -webkit-app-region: no-drag;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
}

.pin-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-text-secondary);
}

.pin-btn--active {
  color: var(--color-accent-light);
  background: rgba(124, 111, 247, 0.12);
}
</style>
