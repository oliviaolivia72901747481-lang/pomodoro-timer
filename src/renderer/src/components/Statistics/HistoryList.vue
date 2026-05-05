<script setup lang="ts">
import { useStatisticsStore } from '@/stores/statistics'

const stats = useStatisticsStore()
</script>

<template>
  <div class="history-list">
    <div class="section-header">
      <h3 class="section-title">历史记录</h3>
      <span class="section-count" v-if="stats.records.length > 0">
        {{ stats.totalPomodoros }} 个番茄
      </span>
    </div>

    <div v-if="stats.recordsByDate.length === 0" class="empty">
      <div class="empty-icon">⏳</div>
      <p>还没有记录，开始你的第一个番茄吧！</p>
    </div>

    <div
      v-for="group in stats.recordsByDate"
      :key="group.date"
      class="date-group"
    >
      <div class="date-header">
        <span class="date-label">{{ group.date }}</span>
        <span class="date-count">{{ group.records.length }} 个完成</span>
      </div>

      <div
        v-for="record in group.records"
        :key="record.id"
        class="record-item"
      >
        <div class="record-left">
          <span class="record-dot">●</span>
          <div class="record-info">
            <span class="record-type">专注 {{ record.durationMinutes }} 分钟</span>
            <span class="record-task" v-if="record.taskTitle">{{ record.taskTitle }}</span>
          </div>
        </div>
        <span class="record-time">
          {{ new Date(record.completedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }}
        </span>
      </div>
    </div>

    <button
      v-if="stats.records.length > 0"
      class="btn-clear"
      @click="stats.clearHistory()"
    >
      清除所有记录
    </button>
  </div>
</template>

<style scoped>
.history-list {
  margin-top: var(--spacing-md);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
}

.section-title {
  font-size: 0.9rem;
  font-weight: 700;
}

.section-count {
  font-size: 0.7rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.empty {
  text-align: center;
  padding: var(--spacing-xl) 0;
  color: var(--color-text-muted);
  font-size: 0.82rem;
}

.empty-icon {
  font-size: 1.8rem;
  margin-bottom: var(--spacing-sm);
  opacity: 0.5;
}

.date-group {
  margin-bottom: var(--spacing-lg);
}

.date-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 0;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.date-label {
  font-size: 0.8rem;
  color: var(--color-text-secondary);
  font-weight: 600;
}

.date-count {
  font-size: 0.7rem;
  color: var(--color-text-muted);
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-size: 0.78rem;
  transition: background var(--transition-fast);
}

.record-item:hover {
  background: var(--color-bg-hover);
}

.record-left {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex: 1;
  min-width: 0;
}

.record-dot {
  color: var(--color-focus);
  font-size: 0.5rem;
  margin-top: 5px;
  flex-shrink: 0;
}

.record-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.record-type {
  color: var(--color-text-primary);
  font-weight: 500;
  font-size: 0.78rem;
}

.record-task {
  color: var(--color-text-muted);
  font-size: 0.7rem;
  margin-top: 1px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.record-time {
  color: var(--color-text-muted);
  font-size: 0.7rem;
  flex-shrink: 0;
  margin-left: 8px;
}

.btn-clear {
  display: block;
  width: 100%;
  margin-top: var(--spacing-md);
  padding: var(--spacing-sm);
  background: none;
  color: rgba(255,107,107,0.5);
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.btn-clear:hover {
  color: #ff6b6b;
  background: rgba(255,107,107,0.05);
}
</style>
