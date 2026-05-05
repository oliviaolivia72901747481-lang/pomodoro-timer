<script setup lang="ts">
import { useStatisticsStore } from '@/stores/statistics'

const stats = useStatisticsStore()
</script>

<template>
  <div class="stats-overview">
    <div class="stats-grid">
      <div class="stat-card">
        <span class="stat-icon">🍅</span>
        <span class="stat-value">{{ stats.todayPomodoros }}</span>
        <span class="stat-label">今日番茄</span>
      </div>

      <div class="stat-card">
        <span class="stat-icon">⏱</span>
        <span class="stat-value">{{ stats.todayFocusMinutes }}<small>min</small></span>
        <span class="stat-label">今日专注</span>
      </div>

      <div class="stat-card">
        <span class="stat-icon">📊</span>
        <span class="stat-value">{{ stats.weekPomodoros }}</span>
        <span class="stat-label">本周番茄</span>
      </div>

      <div class="stat-card">
        <span class="stat-icon">🔥</span>
        <span class="stat-value">{{ stats.totalPomodoros }}</span>
        <span class="stat-label">总计番茄</span>
      </div>
    </div>

    <div class="total-row">
      <div class="total-item">
        <span class="total-label">本周专注</span>
        <span class="total-value">{{ stats.weekFocusMinutes }} 分钟</span>
      </div>
      <div class="total-divider" />
      <div class="total-item">
        <span class="total-label">总计</span>
        <span class="total-value">{{ stats.totalFocusHours }} 小时</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-overview {
  margin-bottom: var(--spacing-lg);
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px 12px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition-fast);
}

.stat-card:hover {
  border-color: var(--color-border-light);
  background: var(--color-bg-card-hover);
}

.stat-icon {
  font-size: 1.2rem;
  margin-bottom: 4px;
  opacity: 0.8;
}

.stat-value {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--color-accent-light);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.stat-value small {
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--color-text-muted);
  margin-left: 2px;
}

.stat-label {
  font-size: 0.68rem;
  color: var(--color-text-muted);
  margin-top: 2px;
  font-weight: 500;
}

.total-row {
  display: flex;
  align-items: center;
  margin-top: var(--spacing-sm);
  padding: 12px 16px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.total-item {
  flex: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
}

.total-label {
  font-size: 0.68rem;
  color: var(--color-text-muted);
  margin-bottom: 2px;
}

.total-value {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--color-text-primary);
}

.total-divider {
  width: 1px;
  height: 28px;
  background: var(--color-border);
}
</style>
