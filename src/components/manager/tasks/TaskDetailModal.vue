<!-- src/components/manager/tasks/TaskDetailModal.vue -->
<template>
  <BaseModal v-model="localOpen" content-class="px-[16px] pt-[14px] pb-[16px]" :overflow-visible="true" size="lg">
    <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
      <!-- Header with color bar -->
      <div class="h-1.5 rounded-t-lg" :style="{ backgroundColor: task.color_code || '#6B7280' }" />

      <div class="p-4">
        <!-- Title & Badges -->
        <div class="flex items-start justify-between gap-3">
          <div class="flex-1">
            <h3 class="text-xl font-extrabold text-gray-900">
              {{ task.title }}
            </h3>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-xs px-2.5 py-1 rounded-full font-medium"
                :class="statusConfig.bg + ' ' + statusConfig.text">
                {{ statusConfig.label }}
              </span>
              <span class="text-xs px-2.5 py-1 rounded-full font-medium" :class="typeConfig.bg">
                {{ typeConfig.icon }} {{ typeConfig.label }}
              </span>
            </div>
          </div>
          <button @click="localOpen = false" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <XIcon class="w-5 h-5" />
          </button>
        </div>

        <!-- Color & Labels -->
        <div class="mt-3 flex items-center gap-3">
          <div class="flex items-center gap-1.5">
            <span class="text-xs text-gray-500">رنگ:</span>
            <div class="w-5 h-5 rounded-full border border-gray-200"
              :style="{ backgroundColor: task.color_code || '#6B7280' }" />
          </div>
          <div v-if="task.labels && task.labels.length" class="flex items-center gap-1.5">
            <span class="text-xs text-gray-500">برچسب‌ها:</span>
            <span v-for="label in Lables" :key="label"
              class="text-xs px-2 py-0.5 rounded-full bg-brand-100 text-brand-700">
              {{ label }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <div v-if="task.description" class="mt-4 p-3 bg-gray-50 rounded-lg">
          <p class="text-sm text-gray-700 whitespace-pre-wrap">
            {{ task.description }}
          </p>
        </div>

        <!-- Tabs -->
        <div class="mt-4 border-b border-gray-200">
          <div class="flex gap-2">
            <button v-for="tab in tabs" :key="tab.key" @click="activeTab = tab.key"
              class="px-4 py-2 text-sm font-medium transition-colors border-b-2" :class="activeTab === tab.key
                ? 'border-brand-400 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'">
              {{ tab.label }}
              <span v-if="tab.badge" class="mr-1 text-xs bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
                {{ tab.badge }}
              </span>
            </button>
          </div>
        </div>

        <!-- Tab Content -->
        <div class="mt-4">
          <!-- تب اطلاعات کلی -->
          <div v-if="activeTab === 'general'" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-gray-50 rounded-lg">
                <p class="text-xs text-gray-500">ایجاد کننده</p>
                <p class="text-sm font-medium text-gray-800">
                  {{ task.creator ? task.creator.full_name + " " + task.creator.last_name : 'نامشخص' }}
                </p>
              </div>
              <div class="p-3 bg-gray-50 rounded-lg">
                <p class="text-xs text-gray-500">تاریخ ایجاد</p>
                <p class="text-sm font-medium text-gray-800">
                  {{ formatDate(task.created_at) }}
                </p>
              </div>
              <div v-if="task.type === 'once'" class="p-3 bg-gray-50 rounded-lg">
                <p class="text-xs text-gray-500">تاریخ شروع</p>
                <p class="text-sm font-medium text-gray-800">
                  {{ task.start_date ? formatDate(task.start_date) : '-' }}
                </p>
              </div>
              <div v-if="task.type === 'once'" class="p-3 bg-gray-50 rounded-lg">
                <p class="text-xs text-gray-500">تاریخ پایان</p>
                <p class="text-sm font-medium text-gray-800">
                  {{ task.end_date ? formatDate(task.end_date) : '-' }}
                </p>
              </div>
            </div>

            <!-- اطلاعات روتین -->
            <div v-if="task.type === 'routine' && task.routine_schedule" class="p-3 bg-purple-50 rounded-lg">
              <h5 class="text-sm font-bold text-purple-800 mb-2">⏰ زمان‌بندی روتین</h5>
              <div class="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <span class="text-gray-500">روز:</span>
                  <span class="font-medium text-gray-800 mr-1">
                    {{ getDayLabel(task.routine_schedule.day_of_week) }}
                  </span>
                </div>
                <div>
                  <span class="text-gray-500">ساعت:</span>
                  <span class="font-medium text-gray-800 mr-1">
                    {{ task.routine_schedule.start_time?.substring(0, 5) }} -
                    {{ task.routine_schedule.end_time?.substring(0, 5) }}
                  </span>
                </div>
                <div>
                  <span class="text-gray-500">تعداد روز:</span>
                  <span class="font-medium text-gray-800 mr-1">
                    {{ task.routine_schedule.duration_days }} روز
                  </span>
                </div>
                <div v-if="task.routine_schedule">
                  <span class="text-gray-500">تاریخ انقضا:</span>
                  <span class="font-medium text-gray-800 mr-1">
                    {{ formatDate(task.routine_schedule.routine_expire_at) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- تب انتسابات -->
          <div v-if="activeTab === 'assignments'" class="space-y-2">
            <div v-for="assignment in task.task_assignments" :key="assignment.id"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center">
                  <span class="text-sm">🏫</span>
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-800">
                    {{ assignment.class?.full_name || assignment.class?.name || 'بدون کلاس' }}
                  </p>
                  <p class="text-xs text-gray-500">
                    معلم: {{ assignment.teacher ? assignment.teacher.first_name + " " + assignment.teacher.last_name :
                      'نامشخص' }}
                  </p>
                </div>
              </div>
              <span class="text-xs text-gray-400">
                {{ formatDate(assignment.created_at) }}
              </span>
            </div>
            <p v-if="!task.task_assignments?.length" class="text-center text-gray-400 text-sm py-4">
              هیچ انتسابی ثبت نشده است
            </p>
          </div>

          <!-- تب معیارهای ارزیابی -->
          <div v-if="activeTab === 'criteria'" class="space-y-2">
            <div v-for="criterion in task.evaluation_criteria" :key="criterion.id"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                  :style="{ backgroundColor: criterion.color + '20', color: criterion.color }">
                  {{ criterion.icon || '📌' }}
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-800">
                    {{ criterion.criterion_name || 'بدون نام' }}
                  </p>
                  <p class="text-xs text-gray-500">
                    نوع: {{ criterion.criterion_type === 'trait' ? 'ویژگی' : 'مهارت' }}
                  </p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-medium text-gray-800">
                  {{ criterion.max_score || 0 }}
                </p>
                <p class="text-xs text-gray-500">حداکثر نمره</p>
              </div>
            </div>
            <p v-if="!task.evaluation_criteria?.length" class="text-center text-gray-400 text-sm py-4">
              هیچ معیار ارزیابی ثبت نشده است
            </p>
          </div>

          <!-- تب آمار -->
          <div v-if="activeTab === 'statistics'" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-green-50 rounded-lg text-center">
                <p class="text-2xl font-bold text-green-700">
                  {{ taskStatistics.total_results || 0 }}
                </p>
                <p class="text-xs text-green-600">تعداد نتایج</p>
              </div>
              <div class="p-3 bg-blue-50 rounded-lg text-center">
                <p class="text-2xl font-bold text-blue-700">
                  {{ taskStatistics.average_score || 0 }}
                </p>
                <p class="text-xs text-blue-600">میانگین نمره</p>
              </div>
            </div>
            <div class="p-3 bg-yellow-50 rounded-lg text-center">
              <p class="text-2xl font-bold text-yellow-700">
                {{ taskStatistics.submission_rate || 0 }}%
              </p>
              <p class="text-xs text-yellow-600">نرخ تحویل</p>
            </div>
          </div>
        </div>

        <!-- Actions -->
        <div class="mt-6 pt-4 border-t border-gray-200 flex justify-end gap-3">
          <button @click="$emit('edit', task)"
            class="h-[36px] px-5 rounded-full text-sm font-bold bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors inline-flex items-center gap-2">
            <EditIcon class="w-4 h-4" />
            ویرایش
          </button>
          <button @click="handleDelete"
            class="h-[36px] px-5 rounded-full text-sm font-bold bg-red-50 text-red-600 hover:bg-red-100 transition-colors inline-flex items-center gap-2">
            <TrashIcon class="w-4 h-4" />
            حذف
          </button>
          <button @click="localOpen = false"
            class="h-[36px] px-5 rounded-full text-sm font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
            بستن
          </button>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import BaseModal from "@/components/common/BaseModal.vue";
import { useManagerTasksStore } from "@/stores/manager/tasks";
import EditIcon from "@/assets/icons/edit.svg?component";
import TrashIcon from "@/assets/icons/trash.svg?component";
import XIcon from "@/assets/icons/x-circle.svg?component";

import { toast } from "vue3-toastify";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  task: { type: Object, required: true }
});

const emit = defineEmits(["update:modelValue", "edit", "delete", "close"]);

const store = useManagerTasksStore();
const localOpen = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v)
});
let Lables = computed(
  () => {
    console.log(props.task.labels);

    if (props.task.labels) {
      return props.task.labels.split(',');
    } else {
      return [];
    }
  }
);

const activeTab = ref('general');
const taskStatistics = ref({
  total_results: 0,
  average_score: 0,
  submission_rate: 0
});

const tabs = computed(() => [
  { key: 'general', label: 'اطلاعات کلی' },
  { key: 'assignments', label: 'انتسابات', badge: props.task?.task_assignments?.length || 0 },
  { key: 'criteria', label: 'معیارها', badge: props.task?.evaluation_criteria?.length || 0 },
  { key: 'statistics', label: 'آمار' }
]);

const statusConfig = computed(() => store.getStatusConfig(props.task?.status));
const typeConfig = computed(() => store.getTypeConfig(props.task?.type));

// دریافت آمار تسک
watch(() => props.task?.id, async (newId) => {
  if (newId && props.modelValue) {
    try {
      const data = await store.fetchTaskStatistics(newId);
      if (data) {
        taskStatistics.value = {
          total_results: data.total_results || 0,
          average_score: data.average_score || 0,
          submission_rate: data.submission_rate || 0
        };
      }
    } catch (err) {
      console.error("Error fetching task statistics:", err);
    }
  }
}, { immediate: true });

function formatDate(date) {
  if (!date) return '-';
  const d = new Date(date);
  return d.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function getDayLabel(day) {
  const days = {
    Saturday: 'شنبه',
    Sunday: 'یکشنبه',
    Monday: 'دوشنبه',
    Tuesday: 'سه‌شنبه',
    Wednesday: 'چهارشنبه',
    Thursday: 'پنجشنبه'
  };
  return days[day] || day;
}

async function handleDelete() {
  if (!confirm(`آیا از حذف وظیفه "${props.task.title}" اطمینان دارید؟`)) return;

  try {
    await store.deleteTask(props.task.id);
    localOpen.value = false;
    emit('delete', props.task.id);
    toast.success('وظیفه با موفقیت حذف شد');
  } catch (err) {
    toast.error(err.message || 'خطا در حذف وظیفه');
  }
}

// وقتی مودال بسته می‌شود
watch(localOpen, (newVal) => {
  if (!newVal) {
    activeTab.value = 'general';
    emit('close');
  }
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>