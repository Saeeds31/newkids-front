<template>
  <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-xs text-gray-500">{{ label }}</p>
        <p class="text-xl font-bold text-gray-900">
          <span v-if="loading" class="inline-block w-8 h-6 bg-gray-200 rounded animate-pulse"></span>
          <span v-else>{{ value }}</span>
        </p>
      </div>
      <div class="w-10 h-10 rounded-xl flex items-center justify-center" :class="colorClasses">
        <span class="text-xl">{{ icon }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [Number, String], required: true },
  icon: { type: String, required: true },
  color: { type: String, default: 'blue' },
  loading: { type: Boolean, default: false }
});

const colorClasses = computed(() => {
  const colors = {
    blue: 'bg-blue-50',
    green: 'bg-green-50',
    yellow: 'bg-yellow-50',
    red: 'bg-red-50',
    purple: 'bg-purple-50',
    orange: 'bg-orange-50',
    gray: 'bg-gray-50',
    pink: 'bg-pink-50',
    teal: 'bg-teal-50'
  };
  return colors[props.color] || colors.blue;
});
</script>