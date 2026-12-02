<template>
  <button
    @click="$emit('click')"
    class="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-brand-200 hover:shadow-sm transition-all group"
  >
    <span class="text-2xl">{{ icon }}</span>
    <span class="text-sm font-medium text-gray-700 group-hover:text-brand-600 transition-colors">
      {{ label }}
    </span>
  </button>
</template>

<script setup>
defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  color: { type: String, default: 'blue' }
});

defineEmits(['click']);
</script>