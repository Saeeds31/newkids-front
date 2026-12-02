<template>
  <div
    @click="$emit('view', report.id)"
    class="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all cursor-pointer"
  >
    <div class="flex items-start justify-between gap-4">
      <!-- Left: Info -->
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <div
            class="w-2 h-8 rounded-full flex-shrink-0"
            :style="{ backgroundColor: report.task_color || '#6B7280' }"
          />
          <div>
            <h4 class="font-bold text-gray-900 text-sm truncate">
              {{ report.task_title }}
            </h4>
            <div class="flex items-center gap-2 mt-0.5">
              <span class="text-xs text-gray-500">{{ report.student_name }}</span>
              <span class="text-gray-300">|</span>
              <span class="text-xs text-gray-500">{{ report.recorded_by }}</span>
            </div>
          </div>
        </div>

        <!-- Evaluations -->
        <div class="mt-2 flex flex-wrap gap-1">
          <span
            v-for="evalItem in evaluationsSlice"
            :key="evalItem.id"
            class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600"
          >
            {{ evalItem.criterion_name }}: {{ evalItem.score }}/{{ evalItem.max_score }}
          </span>
          <span
            v-if="report.evaluations?.length > 3"
            class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400"
          >
            +{{ report.evaluations.length - 3 }}
          </span>
        </div>

        <!-- Progress -->
        <div class="mt-2 flex items-center gap-2">
          <div class="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-500"
              :style="{
                width: `${report.statistics?.percentage || 0}%`,
                backgroundColor: report.task_color || '#6B7280'
              }"
            />
          </div>
          <span class="text-xs font-medium text-gray-600">
            {{ report.statistics?.percentage || 0 }}%
          </span>
        </div>

        <p class="text-xs text-gray-400 mt-1">{{ report.time_ago }}</p>
      </div>

      <!-- Right: Actions -->
      <div class="flex flex-col items-end gap-2 flex-shrink-0">
        <span
          class="text-xs px-2.5 py-1 rounded-full font-medium"
          :class="getStatusClass(report.task_status)"
        >
          {{ report.task_status_label }}
        </span>

        <button
          @click.stop="handleChat"
          class="text-xs px-3 py-1.5 rounded-lg bg-brand-100 text-brand-700 hover:bg-brand-200 transition-colors flex items-center gap-1"
        >
          <span>💬</span>
          گفتگو
          <span
            v-if="report.messages?.unread_count > 0"
            class="w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center"
          >
            {{ report.messages.unread_count }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

// ============ Props ============
const props = defineProps({
  report: {
    type: Object,
    required: true,
    default: () => ({
      id: null,
      task_title: '',
      task_status: '',
      task_status_label: '',
      task_color: '#6B7280',
      student_name: '',
      recorded_by: '',
      recorded_by_id: null,
      student_id: null,
      time_ago: '',
      evaluations: [],
      statistics: {
        percentage: 0
      },
      messages: {
        unread_count: 0
      }
    })
  }
});

// ============ Emits ============
const emit = defineEmits(['view', 'chat']);

// ============ Computed ============
const evaluationsSlice = computed(() => {
  return props.report.evaluations?.slice(0, 3) || [];
});

// ============ Methods ============
function getStatusClass(status) {
  const classes = {
    todo: 'bg-gray-100 text-gray-700',
    doing: 'bg-yellow-100 text-yellow-700',
    done: 'bg-green-100 text-green-700',
    closed: 'bg-blue-100 text-blue-700'
  };
  return classes[status] || 'bg-gray-100 text-gray-700';
}

function handleChat() {
  emit('chat', props.report.id, props.report.recorded_by_id, props.report.student_id);
}
</script>