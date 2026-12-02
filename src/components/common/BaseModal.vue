
<!-- src/components/common/BaseModal.vue -->
<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="fixed inset-0 z-[1000] flex items-center justify-center p-[clamp(10px,2.5vw,24px)]"
    >
      <div
        class="absolute inset-0 bg-black/20 backdrop-blur-[3px]"
        @click="handleBackdrop"
      />

      <div
        :class="[
          'relative z-10 w-[min(92vw,100%)] rounded-[22px] bg-white border border-[#ECECEC] shadow-[0_10px_30px_rgba(0,0,0,0.14)]',
          overflowVisible ? 'overflow-visible' : 'overflow-hidden',
          contentClass,
        ]"
        :style="modalStyle"
      >
        <button
          v-if="showClose"
          type="button"
          class="absolute -left-[42px] top-[0px] z-20 flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[#EAEAEA] bg-white text-[24px] leading-none text-[#EF4444] shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition hover:scale-[1.02]"
          @click="close"
        >
          ×
        </button>

        <slot />
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  closeOnBackdrop: { type: Boolean, default: true },
  showClose: { type: Boolean, default: true },
  maxWidth: { type: String, default: "min(460px, 92vw)" }, // عرض استاندارد
  contentClass: { type: String, default: "p-4 md:p-5" },
  maxHeight: { type: String, default: "95vh" },
  minHeight: { type: String, default: "clamp(300px, 40vh, 500px)" }, // جلوگیری از کوتاه شدن بیش‌ازحد
  overflowVisible: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "close"]);

const modalStyle = computed(() => ({
  maxWidth: props.maxWidth,
  maxHeight: props.maxHeight,
  minHeight: props.minHeight,
}));

function close() {
  emit("update:modelValue", false);
  emit("close");
}

function handleBackdrop() {
  if (!props.closeOnBackdrop) return;
  close();
}
</script>
