<script setup lang="ts">
import { computed } from 'vue'
import { useTaskStore } from '@/stores/task'
import { useTimerStore } from '@/stores/timer'
import TaskItem from './TaskItem.vue'
import TaskForm from './TaskForm.vue'

const taskStore = useTaskStore()
const timerStore = useTimerStore()

const showCompleted = defineModel<boolean>('showCompleted', { default: false })

const displayTasks = computed(() => {
  return showCompleted.value ? taskStore.completedTasks : taskStore.incompleteTasks
})

function handleSelect(id: string) {
  const task = taskStore.taskById(id)
  if (!task || task.isCompleted) return
  timerStore.setActiveTask(timerStore.activeTaskId === id ? null : id)
}

function handleAddTask(title: string, estimated?: number) {
  taskStore.addTask(title, undefined, estimated)
}

function handleUpdate(id: string, changes: { title: string }) {
  taskStore.updateTask(id, changes)
}

function handleDelete(id: string) {
  taskStore.deleteTask(id)
}
</script>

<template>
  <div class="task-list">
    <TaskForm @add-task="handleAddTask" />

    <div class="list-header" v-if="displayTasks.length > 0">
      <span class="list-count">{{ displayTasks.length }} 个任务</span>
    </div>

    <TransitionGroup name="list" tag="div">
      <TaskItem
        v-for="task in displayTasks"
        :key="task.id"
        :task="task"
        :is-active="timerStore.activeTaskId === task.id"
        @select="handleSelect"
        @update="handleUpdate"
        @delete="handleDelete"
        @toggle-complete="taskStore.toggleTaskComplete($event)"
      />
    </TransitionGroup>

    <div class="empty" v-if="displayTasks.length === 0">
      <div class="empty-icon">📋</div>
      <p>{{ showCompleted ? '没有已完成的任务' : '还没有任务，添加一个吧' }}</p>
    </div>

    <button
      class="toggle-completed"
      v-if="taskStore.completedTasks.length > 0 || showCompleted"
      @click="showCompleted = !showCompleted"
    >
      {{ showCompleted ? '← 返回未完成' : `查看已完成 (${taskStore.completedTasks.length})` }}
    </button>
  </div>
</template>

<style scoped>
.task-list {
  padding: var(--spacing-sm) 0;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.list-count {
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
  font-size: 2rem;
  margin-bottom: var(--spacing-sm);
  opacity: 0.5;
}

.toggle-completed {
  display: block;
  width: 100%;
  margin-top: var(--spacing-md);
  padding: var(--spacing-sm);
  background: none;
  color: var(--color-text-muted);
  font-size: 0.75rem;
  font-weight: 500;
  text-align: center;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

.toggle-completed:hover {
  color: var(--color-accent-light);
  background: rgba(124,111,247,0.05);
}

.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-8px);
  height: 0;
}

.list-leave-to {
  opacity: 0;
  transform: translateX(8px);
}
</style>
