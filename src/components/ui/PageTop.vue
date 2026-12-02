<!-- src/components/ui/PageTop.vue -->
<template>
<div class="rounded-2xl border border-gray-200 bg-[#EBEBEB] p-4  shadow-sm">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2 text-sm">
        <span class="text-gray-400">{{ panelTitle }}</span>
        <span class="text-gray-300">›</span>
        <span class="text-gray-600 font-medium">{{ pageName }}</span>
      </div>

      <div class="flex items-center gap-3 text-sm text-gray-500">
        <span class="font-medium text-gray-700">{{ currentTime }}</span>
        <span class="text-gray-300">|</span>
        <span>{{ persianDate }}</span>
      </div>
    </div>

    <div class="mb-3 text-right">
      <h2 class="text-xl md:text-2xl font-bold text-gray-900">{{ title }}</h2>
      <p v-if="subtitle" class="text-gray-500 text-sm">{{ subtitle }}</p>
    </div>

    <div class="flex flex-wrap items-center justify-end gap-3">
      <slot name="actions"></slot>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  panelTitle: { type: String, default: "پنل مدیریت" },
  pageName:   { type: String, required: true },
  title:      { type: String, required: true },
  subtitle:   { type: String, default: "" },
});

const persianDate = computed(() => {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat("fa-IR", { weekday: "long",   timeZone: "Asia/Tehran" }).format(now);
  const day     = new Intl.DateTimeFormat("fa-IR", { day: "numeric",    timeZone: "Asia/Tehran" }).format(now);
  const month   = new Intl.DateTimeFormat("fa-IR", { month: "long",     timeZone: "Asia/Tehran" }).format(now);
  const year    = new Intl.DateTimeFormat("fa-IR", { year: "numeric",   timeZone: "Asia/Tehran" }).format(now);
  return `${weekday} ${day} ${month} ${year}`;
});

const currentTime = ref("");
let timer = null;

function updateTime() {
  currentTime.value = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Tehran",
  }).format(new Date());
}

onMounted(() => {
  updateTime();
  timer = setInterval(updateTime, 60000);
});

onUnmounted(() => clearInterval(timer));
</script>
