<!-- src/components/common/BaseEntityCard.vue -->
<template>
  <article
    class="bg-white rounded-[18px] border border-[#D9DFE6] shadow-[0_1px_2px_rgba(16,24,40,0.04)] overflow-hidden transition-all duration-200 hover:shadow-[0_6px_18px_rgba(16,24,40,0.10)]"
  >
    <!-- Image -->
    <div class="p-2.5 pb-2">
      <img
        :src="image"
        :alt="title"
        :class="[
          'w-full object-cover rounded-[14px]',
       imageHeightClass || 'h-[clamp(140px,22vh,190px)]'
        ]"
        @error="$emit('imageError', $event)"
      />
    </div>

    <!-- Body -->
    <div class="p-4">
      <h3
        class="text-center min-h-[75px] font-extrabold text-[#111827] text-[clamp(24px,2.8vw,34px)] leading-none tracking-tight"
      >
        {{ title }}
      </h3>

      <div v-if="showDividerAfterTitle" class="mt-2 border-t border-[#EEF1F4]" />

      <!-- Meta rows -->
      <div v-if="$slots.meta" class="py-4">
        <slot name="meta" />
      </div>

      <div v-if="$slots.meta && showDividerBeforeBadge" class="border-t border-[#EEF1F4]" />

      <!-- Badge -->
      <div v-if="badgeText" class="mt-4 h-[36px] rounded-[6px] bg-[#A5AB87] text-white text-sm font-semibold flex items-center justify-center">
        {{ badgeText }}
      </div>

      <!-- Actions -->
      <div
        :class="[
          'pt-4',
          actionsGridClass || 'grid grid-cols-2 gap-4'
        ]"
      >
        <slot name="actions" />
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  image: { type: String, required: true },
  badgeText: { type: String, default: "" },
  imageHeightClass: { type: String, default: "" },
  actionsGridClass: { type: String, default: "" },
  showDividerAfterTitle: { type: Boolean, default: true },
  showDividerBeforeBadge: { type: Boolean, default: true },
});

defineEmits(["imageError"]);
</script>
