<!-- src/components/common/BaseSelect.vue -->
<template>
  <div class="relative">
    <select
      :value="modelValue"
      :disabled="disabled"
      @change="$emit('update:modelValue', castValue($event.target.value))"
      class="w-full py-3 rounded-lg bg-gray-100  px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-400/30 disabled:opacity-60 appearance-none"
    >
      <option v-if="placeholder" disabled :value="placeholderValue">{{ placeholder }}</option>
      <slot />
    </select>
    <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-gray-400">⌄</span>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: [String, Number, null], default: null },
  disabled: { type: Boolean, default: false },
  placeholder: { type: String, default: "" },
  placeholderValue: { type: [String, Number, null], default: null },
  number: { type: Boolean, default: false },
});

defineEmits(["update:modelValue"]);

function castValue(v) {
  if (!props.number) return v;
  const n = Number(v);
  return Number.isNaN(n) ? null : n;
}
</script>
