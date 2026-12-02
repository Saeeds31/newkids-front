<template>
  <div
    class="bg-white rounded-[18px] border border-[#D9DFE6] shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
    <!-- Header with color bar -->
    <div class="h-1.5" :style="{ backgroundColor: task.color_code || '#6B7280' }" />

    <div class="p-4">
      <!-- Title & Badges -->
      <div class="flex items-start justify-between gap-2">
        <h4 class="font-bold text-gray-900 text-sm line-clamp-2 flex-1">
          {{ task.title }}
        </h4>
        <span class="text-xs px-2 py-0.5 rounded-full" :class="typeConfig.bg">
          {{ typeConfig.icon }}
        </span>
      </div>

      <!-- Status -->
      <div class="mt-2 flex items-center gap-2">
        <span class="text-xs px-2 py-0.5 rounded-full" :class="statusConfig.bg + ' ' + statusConfig.text">
          {{ statusConfig.label }}
        </span>
        <span class="text-xs text-gray-400">
          {{ task.created_at ? formatDate(task.created_at) : '' }}
        </span>
      </div>

      <!-- Assignments -->
      <div class="mt-3 flex flex-wrap gap-1">
        <span v-for="assignment in task.task_assignments?.slice(0, 2)" :key="assignment.id"
          class="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
          {{ assignment.class?.name || '' }}
          <span class="text-sm text-green-600">
            {{ assignment.teacher ?
              assignment.teacher.first_name + ' '
              + assignment.teacher.last_name : '' }}

          </span>
        </span>
        <span v-if="task.task_assignments?.length > 2" class="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-400">
          +{{ task.task_assignments.length - 2 }}
        </span>
      </div>

      <!-- Actions -->
      <div class="mt-4 flex items-center gap-2">
        <button @click="$emit('view', task)"
          class="flex-1 text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
          مشاهده
        </button>
        <button @click="$emit('edit', task)" class="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors">
          <EditIcon class="w-4 h-4" />
        </button>
        <button @click="$emit('delete', task.id)"
          class="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors">
          <TrashIcon class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useManagerTasksStore } from "@/stores/manager/tasks";
import EditIcon from "@/assets/icons/edit.svg?component";
import TrashIcon from "@/assets/icons/trash.svg?component";

const props = defineProps({
  task: { type: Object, required: true }
});

defineEmits(['edit', 'delete', 'view']);

const store = useManagerTasksStore();

const statusConfig = computed(() => store.getStatusConfig(props.task.status));
const typeConfig = computed(() => store.getTypeConfig(props.task.type));

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('fa-IR');
}
</script>