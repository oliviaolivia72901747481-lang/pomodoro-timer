<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  addTask: [title: string, estimated?: number]
}>()

const title = ref('')
const estimated = ref<number | undefined>(undefined)
const showEstimated = ref(false)

function submit() {
  const trimmed = title.value.trim()
  if (!trimmed) return
  emit('addTask', trimmed, estimated.value)
  title.value = ''
  estimated.value = undefined
  showEstimated.value = false
}
</script>

<template>
  <form class="task-form" @submit.prevent="submit">
    <div class="form-row">
      <input
        v-model="title"
        type="text"
        class="task-input"
        placeholder="添加新任务..."
        maxlength="200"
      />
      <button type="submit" class="btn-add" :disabled="!title.trim()">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>

    <Transition name="slide">
      <div class="form-extras" v-if="showEstimated">
        <input
          v-model.number="estimated"
          type="number"
          class="est-input"
          placeholder="预计番茄数"
          min="1" max="20"
        />
      </div>
    </Transition>

    <button
      type="button"
      class="btn-toggle"
      @click="showEstimated = !showEstimated"
    >
      {{ showEstimated ? '收起' : '添加预计番茄数' }}
    </button>
  </form>
</template>

<style scoped>
.task-form {
  margin-bottom: var(--spacing-md);
}

.form-row {
  display: flex;
  gap: 8px;
}

.task-input {
  flex: 1;
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: var(--color-bg-input);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-size: 0.875rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.task-input::placeholder {
  color: var(--color-text-muted);
}

.task-input:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.btn-add {
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--color-accent), #9b8cf7);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(124,111,247,0.3);
}

.btn-add:hover:not(:disabled) {
  transform: scale(1.05);
}

.btn-add:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  box-shadow: none;
}

.form-extras {
  margin-top: var(--spacing-xs);
}

.est-input {
  width: 100%;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  background: var(--color-bg-input);
  border: 1px solid var(--color-border);
  color: var(--color-text-primary);
  font-size: 0.8rem;
}

.est-input:focus {
  border-color: var(--color-accent);
}

.btn-toggle {
  background: none;
  color: var(--color-text-muted);
  font-size: 0.72rem;
  padding: 4px 0;
  margin-top: 4px;
}

.btn-toggle:hover {
  color: var(--color-text-secondary);
}

.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
