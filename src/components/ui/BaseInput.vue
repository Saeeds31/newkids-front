<!-- src/components/ui/BaseInput.vue -->
<template>
  <label class="block text-right">
    <span v-if="label" class="mb-2 block text-sm font-medium text-gray-600">
      {{ label }}
    </span>

    <div
      :class="[
        'relative rounded-lg border border-transparent bg-gray-200 transition-all duration-200',
        'px-4 py-3 shadow-sm',
        'focus-within:border-brand-100 focus-within:shadow-input-focus focus-within:bg-white',
        disabled
          ? 'opacity-60 cursor-not-allowed'
          : 'hover:shadow-input-focus/40',
      ]"
    >
      <input
        :value="modelValue"
        @input="onInput"
        :type="resolvedType"
        :inputmode="inputmode"
        :placeholder="placeholder"
        :disabled="disabled"
        :dir="dir"
        :class="[
          'w-full bg-transparent text-base md:text-lg text-gray-800 placeholder:text-gray-400 focus:outline-none',
          inputClass,
          hasRightAction ? 'pr-7' : '',
        ]"
      />

      <!-- دکمه نمایش/مخفی رمز -->
      <button
        v-if="showEyeButton"
        type="button"
        class="absolute right-4 top-1/2 -translate-y-1/2 rounded-md text-gray-600 transition hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-400"
        @click="togglePassword"
        :aria-label="showPassword ? 'مخفی کردن رمز' : 'نمایش رمز'"
      >
        <svg
          v-if="!showPassword"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          class="h-5 w-5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
          />
          <circle cx="12" cy="12" r="3" />
        </svg>

        <!-- Eye Off (مخفی) -->
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          class="h-5 w-5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3 3l18 18M10.584 10.587A2 2 0 0012 14a2 2 0 001.414-.586M9.88 5.09A10.958 10.958 0 0112 5c4.478 0 8.268 2.943 9.542 7a11.036 11.036 0 01-4.132 5.411M6.228 6.228A11.02 11.02 0 002.458 12c1.274 4.057 5.064 7 9.542 7a10.96 10.96 0 005.772-1.63"
          />
        </svg>
      </button>

      <!-- دکمه پاک کردن (اگر آیکن رمز نبود) -->
      <button
        v-else-if="clearable && modelValue"
        type="button"
        class="absolute right-4 top-1/2 -translate-y-1/2 rounded-md bg-gray-900 text-white transition hover:bg-gray-300 hover:text-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-400"
        @click="$emit('clear')"
        aria-label="پاک کردن"
      >
        <span class="flex h-6 w-6 items-center justify-center pt-1"> ✕ </span>
      </button>
    </div>
  </label>
</template>

<script setup>
import { computed, ref } from "vue";

const showEyeButton = computed(
  () => props.passwordToggle && !!props.modelValue,
);

const props = defineProps({
  modelValue: { type: String, default: "" },
  label: String,
  placeholder: String,
  type: { type: String, default: "text" },
  inputmode: { type: String, default: "text" },
  disabled: Boolean,
  clearable: { type: Boolean, default: false },

  // جدید:
  dir: { type: String, default: "rtl" }, // rtl | ltr | auto
  inputClass: { type: String, default: "" }, // برای کلاس سفارشی مثل placeholder/text alignment
  passwordToggle: { type: Boolean, default: false }, // فقط برای فیلد رمز
});

const emit = defineEmits(["update:modelValue", "clear"]);

const showPassword = ref(false);

const resolvedType = computed(() => {
  if (props.passwordToggle && props.type === "password") {
    return showPassword.value ? "text" : "password";
  }
  return props.type;
});

const hasRightAction = computed(() => {
  if (props.passwordToggle) return true;
  if (props.clearable && props.modelValue) return true;
  return false;
});

function togglePassword() {
  showPassword.value = !showPassword.value;
}

function onInput(event) {
  emit("update:modelValue", event.target.value);
}
</script>
