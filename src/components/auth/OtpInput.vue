<template>
  <div class="flex items-center justify-center gap-3" dir="ltr">
    <input
      v-for="(_, i) in values"
      :key="i"
      :ref="(el) => (boxes[i] = el)"
      :value="values[i]"
      :disabled="disabled"
      inputmode="numeric"
      maxlength="1"
      placeholder="-"
      class="w-12 h-12 text-center text-lg md:text-xl rounded-xl bg-gray-100 border border-transparent focus:border-brand-400 focus:bg-white focus:outline-none placeholder:text-gray-400"
      @input="(e) => handleInput(i, e)"
      @keydown="(e) => onKeydown(i, e)"
      @paste="(e) => onPaste(i, e)"
    />
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from "vue";

const props = defineProps({
  length: { type: Number, default: 6 },
  modelValue: { type: String, default: "" },
  disabled: { type: Boolean, default: false },
});
const emit = defineEmits(["update:modelValue", "complete"]);

const boxes = ref([]);
const values = ref(Array(props.length).fill(""));

function normalizeToLength(v = "") {
  const arr = String(v).replace(/\D/g, "").split("").slice(0, props.length);
  return [...arr, ...Array(props.length - arr.length).fill("")];
}

watch(
  () => props.modelValue,
  (v) => {
    values.value = normalizeToLength(v);
  },
  { immediate: true },
);

function focusBox(i) {
  nextTick(() => boxes.value[i] && boxes.value[i].focus());
}

function handleInput(i, e) {
  let val = String(e.target.value || "").replace(/\D/g, "");

  if (!val) {
    values.value[i] = "";
    emit("update:modelValue", values.value.join(""));
    return;
  }

  if (val.length > 1) {
    const chars = val.split("");
    for (let k = 0; k < chars.length && i + k < props.length; k++) {
      values.value[i + k] = chars[k];
    }
    emit("update:modelValue", values.value.join(""));
    focusBox(Math.min(i + val.length, props.length - 1));
  } else {
    values.value[i] = val;
    emit("update:modelValue", values.value.join(""));
    if (i < props.length - 1) focusBox(i + 1);
  }

  if (values.value.every((x) => x !== "")) {
    emit("complete", values.value.join(""));
  }
}

function onKeydown(i, e) {
  if (e.key === "Backspace") {
    if (values.value[i]) {
      values.value[i] = "";
      emit("update:modelValue", values.value.join(""));
    } else if (i > 0) {
      focusBox(i - 1);
      values.value[i - 1] = "";
      emit("update:modelValue", values.value.join(""));
    }
    e.preventDefault();
    return;
  }

  if (
    !/^\d$/.test(e.key) &&
    !["Tab", "ArrowLeft", "ArrowRight"].includes(e.key)
  ) {
    e.preventDefault();
  }
}

function onPaste(i, e) {
  const txt = e.clipboardData?.getData("text") || "";
  const digits = txt.replace(/\D/g, "");
  if (!digits) return;
  e.preventDefault();
  handleInput(i, { target: { value: digits } });
}

onMounted(() => {
  values.value = normalizeToLength(props.modelValue);
});
</script>
