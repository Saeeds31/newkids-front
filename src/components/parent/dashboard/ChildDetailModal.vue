<template>
  <BaseModal
    :model-value="open"
    @update:model-value="$emit('close')"
    content-class="px-[16px] pt-[14px] pb-[16px]"
    size="lg"
  >
    <div class="flex flex-col max-h-[90vh]" v-if="child">
      <!-- Header -->
      <div class="flex items-center gap-4 border-b border-gray-100 pb-4">
        <img
          :src="resolveImageUrl(child.info?.avatar)"
          class="w-16 h-16 rounded-full object-cover ring-2 ring-brand-100"
          @error="handleImageError"
        />
        <div class="flex-1">
          <h3 class="text-xl font-extrabold text-gray-900">{{ child.info?.full_name }}</h3>
          <p class="text-sm text-gray-500">{{ child.info?.class_name }}</p>
          <div class="flex items-center gap-3 mt-1 text-xs text-gray-400">
            <span>{{ child.info?.age }} سال</span>
            <span>|</span>
            <span>کد: {{ child.info?.student_code || '-' }}</span>
          </div>
        </div>
        <button @click="$emit('close')" class="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <XIcon class="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <!-- Content -->
      <div class="flex-1 overflow-y-auto py-4 space-y-4">
        <!-- Statistics -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div class="bg-blue-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-blue-700">{{ child.task_statistics?.total_tasks || 0 }}</p>
            <p class="text-xs text-blue-600">کل وظایف</p>
          </div>
          <div class="bg-green-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-green-700">{{ child.task_statistics?.completed_tasks || 0 }}</p>
            <p class="text-xs text-green-600">انجام شده</p>
          </div>
          <div class="bg-yellow-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-yellow-700">{{ child.task_statistics?.doing_tasks || 0 }}</p>
            <p class="text-xs text-yellow-600">در حال انجام</p>
          </div>
          <div class="bg-purple-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-purple-700">{{ child.task_statistics?.average_score || 0 }}</p>
            <p class="text-xs text-purple-600">میانگین نمره</p>
          </div>
        </div>

        <!-- Today Schedules -->
        <div class="bg-gray-50 rounded-xl p-4">
          <h4 class="font-bold text-gray-800 mb-3">📅 برنامه امروز</h4>
          <div v-if="child.today_schedules?.total === 0" class="text-sm text-gray-400">
            امروز کلاسی ندارد
          </div>
          <div class="space-y-2">
            <div
              v-for="schedule in child.today_schedules?.current"
              :key="schedule.id"
              class="flex items-center justify-between p-2 bg-green-100 rounded-lg"
            >
              <span class="font-medium text-gray-800">{{ schedule.subject_name }}</span>
              <span class="text-xs text-green-700">🟢 در حال برگزاری</span>
            </div>
            <div
              v-for="schedule in child.today_schedules?.upcoming"
              :key="schedule.id"
              class="flex items-center justify-between p-2 bg-blue-50 rounded-lg"
            >
              <span class="font-medium text-gray-800">{{ schedule.subject_name }}</span>
              <span class="text-xs text-blue-600">{{ schedule.start_time?.substring(0, 5) }}</span>
            </div>
            <div
              v-for="schedule in child.today_schedules?.past"
              :key="schedule.id"
              class="flex items-center justify-between p-2 bg-gray-100 rounded-lg opacity-60"
            >
              <span class="font-medium text-gray-600">{{ schedule.subject_name }}</span>
              <span class="text-xs text-gray-400">✓ برگزار شد</span>
            </div>
          </div>
        </div>

        <!-- Weekly Schedule -->
        <div class="bg-gray-50 rounded-xl p-4">
          <h4 class="font-bold text-gray-800 mb-3">🗓️ برنامه هفتگی</h4>
          <div class="grid grid-cols-2 md:grid-cols-6 gap-2">
            <div
              v-for="(day, key) in child.weekly_schedule"
              :key="key"
              class="bg-white rounded-lg p-2 text-center"
              :class="key === getTodayKey() ? 'ring-2 ring-brand-400' : ''"
            >
              <p class="text-xs font-bold text-gray-600">{{ day.day_label }}</p>
              <div v-if="day.classes.length === 0" class="text-[10px] text-gray-400 mt-1">-</div>
              <div v-else class="mt-1 space-y-0.5">
                <div
                  v-for="cls in day.classes"
                  :key="cls.id"
                  class="text-[10px] text-gray-700 truncate"
                  :title="cls.subject_name"
                >
                  {{ cls.subject_name }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Results -->
        <div class="bg-gray-50 rounded-xl p-4">
          <div class="flex items-center justify-between mb-3">
            <h4 class="font-bold text-gray-800">📝 آخرین نتایج</h4>
          </div>
          <div v-if="!child.recent_results?.length" class="text-sm text-gray-400">
            هنوز نتیجه‌ای ثبت نشده است
          </div>
          <div class="space-y-2">
            <div
              v-for="result in child.recent_results"
              :key="result.id"
              class="flex items-center justify-between p-2 bg-white rounded-lg"
            >
              <div>
                <p class="text-sm font-medium text-gray-800">{{ result.task_title }}</p>
                <p class="text-xs text-gray-400">{{ result.time_ago }}</p>
              </div>
              <div class="flex items-center gap-3">
                <div class="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500"
                    :style="{
                      width: `${result.percentage}%`,
                      backgroundColor: result.color_code || '#6B7280'
                    }"
                  />
                </div>
                <span class="text-sm font-bold" :style="{ color: result.color_code || '#6B7280' }">
                  {{ result.percentage }}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed } from "vue";
import BaseModal from "@/components/common/BaseModal.vue";
import XIcon from "@/assets/icons/x-circle.svg?component";

const props = defineProps({
  open: { type: Boolean, default: false },
  child: { type: Object, default: null }
});

const emit = defineEmits(['close']);

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

function handleImageError(event) {
  event.target.src = "/static_images/images/noimage.png";
}

function getTodayKey() {
  const days = {
    Saturday: 'Saturday',
    Sunday: 'Sunday',
    Monday: 'Monday',
    Tuesday: 'Tuesday',
    Wednesday: 'Wednesday',
    Thursday: 'Thursday'
  };
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  return days[today] || 'Saturday';
}
</script>