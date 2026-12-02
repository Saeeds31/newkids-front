<!-- src/components/teacher/tasks/TaskCard.vue -->
<template>
  <div
    class="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:shadow-md transition-all cursor-pointer"
    @click="$emit('view', task)">
    <div class="flex items-center gap-2 md:gap-4 flex-col md:flex-row flex-1">
      <!-- Color Bar -->
      <div class="w-full h-1.5 md:w-1.5 md:h-12 rounded-full flex-shrink-0" :style="{ backgroundColor: task.color_code || '#6B7280' }" />

      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <h4 class="font-bold text-gray-900 text-sm md:truncate">{{ task.title }}</h4>
          <span class="text-xs px-2 py-0.5 rounded-full" :class="typeConfig.bg">
            {{ typeConfig.icon }}
          </span>
        </div>

        <div class="flex flex-col md:flex-row items-center gap-3 mt-1 text-xs text-gray-500">
          <span>{{ task.class?.name || 'بدون کلاس' }}</span>
          <span class="hidden md:block text-gray-300">|</span>
          <span class="flex items-center gap-1">
            👨‍🎓 {{ task.statistics?.total_students || 0 }}
          </span>
          <span class="hidden md:block text-gray-300">|</span>
          <span class="flex items-center gap-1">
            ✅ {{ task.statistics?.results_count || 0 }}
          </span>
          <span v-if="task.start_date" class="hidden md:block text-gray-300">|</span>
          <span v-if="task.start_date" class="text-xs text-gray-400">
            شروع: {{ formatDate(task.start_date) }}
          </span>
        </div>

        <!-- Progress Bar -->
        <div class="mt-2 flex items-center gap-2">
          <div class="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div class="h-full rounded-full transition-all duration-500" :style="{
              width: `${task.statistics?.progress || 0}%`,
              backgroundColor: task.color_code || '#6B7280'
            }" />
          </div>
          <span class="text-xs font-medium text-gray-600 whitespace-nowrap">
            {{ task.statistics?.progress || 0 }}%
          </span>
        </div>

        <!-- Cannot Record Reason -->
        <div v-if="!task.statistics?.can_record && task.statistics?.cannot_record_reason" class="mt-1">
          <span class="text-xs text-amber-600 flex items-center gap-1">
            <span>⚠️</span>
            {{ getTitleError(task.statistics.cannot_record_reason) }}
          </span>
        </div>
      </div>

      <div class="flex items-center flex-col md:flex-row gap-3 flex-shrink-0">
        <span class="text-xs px-2.5 py-1 rounded-full font-medium" :class="statusConfig.bg + ' ' + statusConfig.text">
          {{ statusConfig.label }}
        </span>

        <!-- دکمه ثبت نتیجه با وضعیت غیرفعال -->
        <button v-if="task.statistics?.can_record" @click.stop="$emit('record', task.id)"
          class="px-4 py-1.5 rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm font-bold transition-colors">
          ثبت نتیجه
        </button>
        <button v-else disabled
          class="px-4 py-1.5 rounded-full bg-gray-200 text-gray-500 text-sm font-bold cursor-not-allowed opacity-60"
          :title="task.statistics?.cannot_record_reason || 'امکان ثبت نتیجه وجود ندارد'">
          ثبت نتیجه
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useTeacherTasksStore } from "@/stores/teacher/tasks";

const props = defineProps({
  task: { type: Object, required: true }
});

defineEmits(['record', 'view']);

const store = useTeacherTasksStore();

const statusConfig = computed(() => store.getStatusConfig(props.task.status));
const typeConfig = computed(() => store.getTypeConfig(props.task.type));
function getTitleError(message) {
  if (message.includes(':')) {
    return `زمان شروع این وظیفه ${new Date(props.task.start_date).toLocaleDateString('fa')} است`
  }
  return message
}
function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
</script>