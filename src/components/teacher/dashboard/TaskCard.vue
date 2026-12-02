<template>
  <div
    @click="$emit('click')"
    class="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-200 hover:shadow-sm transition-all cursor-pointer"
  >
    <div class="flex items-center gap-3 flex-1">
      <div
        class="w-1.5 h-12 rounded-full flex-shrink-0"
        :style="{ backgroundColor: task.color_code || '#6B7280' }"
      />
      <div class="flex-1 min-w-0">
        <p class="text-sm font-medium text-gray-900 truncate">{{ task.title }}</p>
        <div class="flex items-center flex-col md:flex-row gap-2 mt-0.5">
          <span class="text-xs text-gray-400">{{ task.class_name || 'بدون کلاس' }}</span>
          <span
            class="text-xs px-2 py-0.5 rounded-full"
            :class="statusConfig.bg + ' ' + statusConfig.text"
          >
            {{ statusConfig.label }}
          </span>
          <span class="hidden md:block text-xs text-gray-300">|</span>
          <span class="text-xs text-gray-400">
            {{ typeConfig.icon }} {{ typeConfig.label }}
          </span>
        </div>
      </div>
    </div>
    <div class="flex-shrink-0 mr-2">
      <ChevronLeftIcon class="w-4 h-4 text-gray-300" />
    </div>
  </div>
</template>

<script setup>
import ChevronLeftIcon from "@/assets/icons/chevron-left.svg?component";

defineProps({
  task: { type: Object, required: true },
  statusConfig: { type: Object, required: true },
  typeConfig: { type: Object, required: true }
});

defineEmits(['click']);
</script>