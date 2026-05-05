<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTaskStore } from '@/stores/task'
import TaskList from '@/components/Task/TaskList.vue'

const taskStore = useTaskStore()
const showCompleted = ref(false)

onMounted(async () => {
  await taskStore.loadFromStorage()
})
</script>

<template>
  <div class="tasks-view">
    <h2 class="view-title">任务管理</h2>
    <TaskList v-model:show-completed="showCompleted" />
  </div>
</template>

<style scoped>
.tasks-view {
  padding-bottom: var(--spacing-xl);
}

.view-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}
</style>
