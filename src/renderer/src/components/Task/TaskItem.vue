<script setup lang="ts">
import { computed, ref, nextTick } from 'vue'
import type { Task } from '@/types/task'

const props = defineProps<{
  task: Task
  isActive: boolean
}>()

const emit = defineEmits<{
  select: [id: string]
  delete: [id: string]
  toggleComplete: [id: string]
  update: [id: string, changes: { title: string }]
}>()

const isEditing = ref(false)
const editTitle = ref('')

const pomodoroProgress = computed(() => {
  if (!props.task.estimatedPomodoros) return null
  return `${props.task.completedPomodoros}/${props.task.estimatedPomodoros}`
})

function startEdit(event: MouseEvent) {
  event.stopPropagation()
  editTitle.value = props.task.title
  isEditing.value = true
  nextTick(() => {
    const input = document.querySelector(`[data-edit-id="${props.task.id}"]`) as HTMLInputElement
    input?.focus()
    input?.select()
  })
}

function saveEdit() {
  const trimmed = editTitle.value.trim()
  if (trimmed && trimmed !== props.task.title) {
    emit('update', props.task.id, { title: trimmed })
  }
  isEditing.value = false
}

function cancelEdit() {
  isEditing.value = false
}

function handleEditKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') saveEdit()
  if (e.key === 'Escape') cancelEdit()
}
</script>

<template>
  <div
    class="task-item"
    :class="{
      'task-item--active': isActive,
      'task-item--completed': task.isCompleted
    }"
  >
    <div class="task-main">
      <button
        class="task-check"
        @click.stop="emit('toggleComplete', task.id)"
      >
        <div v-if="task.isCompleted" class="check-done">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div v-else class="check-empty" />
      </button>

      <div class="task-info" @click="emit('select', task.id)">
        <input
          v-if="isEditing"
          :data-edit-id="task.id"
          v-model="editTitle"
          class="edit-input"
          maxlength="200"
          @keydown="handleEditKeydown"
          @blur="saveEdit"
          @click.stop
        />
        <template v-else>
          <span class="task-title">{{ task.title }}</span>
          <span class="task-meta" v-if="task.description">{{ task.description }}</span>
        </template>
      </div>

      <div class="task-pomodoros" v-if="!isEditing">
        <span class="pomodoro-count">
          {{ task.completedPomodoros }}
          <span v-if="pomodoroProgress" class="pomodoro-est">
            / {{ task.estimatedPomodoros }}
          </span>
        </span>
        <span class="pomodoro-icon">🍅</span>
      </div>
    </div>

    <div class="task-actions" v-if="!isEditing">
      <button class="action-btn" @click="startEdit">
        编辑
      </button>
      <button class="action-btn action-btn--danger" @click.stop="emit('delete', task.id)">
        删除
      </button>
    </div>
  </div>
</template>

<style scoped>
.task-item {
  padding: 10px 14px;
  border-radius: var(--radius-md);
  background: var(--color-bg-card);
  border: 1px solid transparent;
  margin-bottom: 6px;
  transition: all var(--transition-fast);
  cursor: pointer;
}

.task-item:hover {
  border-color: var(--color-border-light);
  background: var(--color-bg-card-hover);
}

.task-item--active {
  border-color: var(--color-accent);
  background: rgba(124, 111, 247, 0.06);
  box-shadow: 0 0 0 1px rgba(124, 111, 247, 0.15);
}

.task-item--active:hover {
  border-color: var(--color-accent);
}

.task-item--completed {
  opacity: 0.55;
}

.task-item--completed:hover {
  opacity: 0.75;
}

.task-main {
  display: flex;
  align-items: center;
  gap: 10px;
}

.task-check {
  background: none;
  padding: 0;
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.check-empty {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid rgba(255,255,255,0.15);
  transition: border-color var(--transition-fast);
}

.task-item:hover .check-empty {
  border-color: var(--color-accent);
}

.check-done {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--color-break);
  display: flex;
  align-items: center;
  justify-content: center;
}

.task-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.task-title {
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}

.task-item--completed .task-title {
  text-decoration: line-through;
  color: var(--color-text-muted);
}

.task-meta {
  font-size: 0.7rem;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.edit-input {
  width: 100%;
  padding: 3px 8px;
  background: var(--color-bg-primary);
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-sm);
  color: var(--color-text-primary);
  font-size: 0.85rem;
  font-weight: 500;
  outline: none;
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.task-pomodoros {
  display: flex;
  align-items: center;
  gap: 3px;
  flex-shrink: 0;
}

.pomodoro-count {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}

.pomodoro-est {
  font-weight: 400;
  color: var(--color-text-muted);
  font-size: 0.7rem;
}

.pomodoro-icon {
  font-size: 0.7rem;
  opacity: 0.7;
}

.task-actions {
  display: flex;
  gap: var(--spacing-sm);
  margin-top: 6px;
  padding-left: 30px;
}

.action-btn {
  background: none;
  color: var(--color-text-muted);
  font-size: 0.7rem;
  font-weight: 500;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all var(--transition-fast);
}

.action-btn:hover {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.04);
}

.action-btn--danger:hover {
  color: #ff6b6b;
  background: rgba(255,107,107,0.08);
}
</style>
