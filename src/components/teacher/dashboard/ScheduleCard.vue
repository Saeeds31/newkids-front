<template>
  <div
    class="flex items-center justify-between p-3 rounded-xl border"
    :class="borderClass"
  >
    <div class="flex items-center gap-3">
      <div
        class="w-10 h-10 rounded-full flex items-center justify-center text-sm"
        :class="iconBgClass"
      >
        {{ schedule.subject_name?.charAt(0) || '📚' }}
      </div>
      <div>
        <p class="text-sm font-medium text-gray-800">{{ schedule.subject_name || 'بدون درس' }}</p>
        <p class="text-xs text-gray-500">{{ schedule.class_name || 'بدون کلاس' }}</p>
      </div>
    </div>
    <div class="text-right">
      <p class="text-sm font-bold text-gray-800">
        {{ schedule.start_time?.substring(0, 5) }}
      </p>
      <p class="text-xs text-gray-400">
        {{ schedule.end_time?.substring(0, 5) }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  schedule: { type: Object, required: true },
  status: { type: String, default: 'upcoming' }
});

const borderClass = computed(() => {
  const classes = {
    current: 'border-green-200 bg-green-50/30',
    upcoming: 'border-blue-200 bg-blue-50/30',
    past: 'border-gray-200 bg-gray-50'
  };
  return classes[props.status] || classes.upcoming;
});

const iconBgClass = computed(() => {
  const classes = {
    current: 'bg-green-100 text-green-600',
    upcoming: 'bg-blue-100 text-blue-600',
    past: 'bg-gray-100 text-gray-400'
  };
  return classes[props.status] || classes.upcoming;
});
</script>