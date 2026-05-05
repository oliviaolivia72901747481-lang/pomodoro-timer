<script setup lang="ts">
import { onMounted } from 'vue'
import { useStatisticsStore } from '@/stores/statistics'
import StatsOverview from '@/components/Statistics/StatsOverview.vue'
import HistoryList from '@/components/Statistics/HistoryList.vue'

const statisticsStore = useStatisticsStore()

onMounted(async () => {
  await statisticsStore.loadFromStorage()
})
</script>

<template>
  <div class="statistics-view">
    <h2 class="view-title">统计</h2>
    <StatsOverview />
    <HistoryList />
  </div>
</template>

<style scoped>
.statistics-view {
  padding-bottom: var(--spacing-xl);
}

.view-title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}
</style>
