<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      'w-full rounded-lg py-3.5 md:py-4 text-base md:text-lg text-white font-semibold transition-colors duration-200',
      'bg-brand-400 shadow-button',
      'hover:bg-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white',
      disabled ? 'opacity-60 cursor-not-allowed shadow-none' : '',
    ]"
  >
    <slot />
  </button>
</template>

<script setup>
const props = defineProps({
  type: {
    type: String,
    default: "button",
  },
  disabled: Boolean,
});
</script>
