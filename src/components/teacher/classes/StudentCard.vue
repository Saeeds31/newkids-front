<template>
  <div class="p-6">
    <div class="flex flex-col items-center text-center">
      <!-- Avatar -->
      <div class="relative">
        <img
          :src="resolveImageUrl(student.avatar)"
          class="w-32 h-32 rounded-full object-cover ring-4 ring-brand-100 shadow-lg"
          @error="onImageError"
        />
        <div class="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-green-500 ring-2 ring-white flex items-center justify-center">
          <span class="text-white text-xs">✓</span>
        </div>
      </div>

      <!-- Name -->
      <h3 class="text-2xl font-extrabold text-gray-900 mt-4">
        {{ student.full_name }}
      </h3>
      <p class="text-sm text-gray-500">{{ student.student_code || 'کد دانش‌آموزی' }}</p>

      <!-- Details Grid -->
      <div class="grid grid-cols-2 gap-4 w-full max-w-md mt-6">
        <div class="bg-gray-50 rounded-lg p-3">
          <p class="text-xs text-gray-400">سن</p>
          <p class="text-sm font-bold text-gray-800">{{ student.age || '-' }} سال</p>
        </div>
        <div class="bg-gray-50 rounded-lg p-3">
          <p class="text-xs text-gray-400">کد ملی</p>
          <p class="text-sm font-bold text-gray-800">{{ student.national_code || '-' }}</p>
        </div>
        <div class="bg-gray-50 rounded-lg p-3 col-span-2">
          <p class="text-xs text-gray-400">والد</p>
          <p class="text-sm font-bold text-gray-800">{{ student.parent_name || 'نامشخص' }}</p>
        </div>
        <div class="bg-gray-50 rounded-lg p-3 col-span-2">
          <p class="text-xs text-gray-400">تاریخ تولد</p>
          <p class="text-sm font-bold text-gray-800">{{ formatDate(student.birth_date) }}</p>
        </div>
      </div>

      <!-- Quick Actions - فقط دکمه پیام -->
      <div class="flex items-center gap-3 mt-6">
        <button class="px-4 py-2 rounded-lg bg-brand-100 text-brand-700 hover:bg-brand-200 transition-colors text-sm font-medium flex items-center gap-2">
          <span>💬</span>
          ارسال پیام
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
  student: { type: Object, required: true }
});
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}


function formatDate(date) {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function onImageError(e) {
  e.target.src = defaultAvatar.value;
}
</script>