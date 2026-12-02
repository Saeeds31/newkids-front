<!-- src/components/teacher/tasks/TaskRecordingModal.vue -->
<template>
  <BaseModal :model-value="open" @update:model-value="$emit('close')" content-class="px-[16px] pt-[14px] pb-[16px]"
    size="xl">
    <div class="flex flex-col max-h-[90vh]">
      <!-- Header -->
      <div class="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h3 class="text-lg font-extrabold text-gray-900">
            {{ store.currentTask?.title }}
          </h3>
          <p class="text-sm text-gray-500">
            {{ store.currentTask?.class?.name }} | {{ store.students.length }} دانش‌آموز
          </p>
        </div>
        <button @click="$emit('close')" class="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <XIcon class="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <!-- Progress -->
      <div class="py-3">
        <div class="flex items-center justify-between text-sm text-gray-500 mb-1">
          <span>پیشرفت ثبت نتایج</span>
          <span>{{ store.progress }}% ({{ completedCount }}/{{ store.students.length }})</span>
        </div>
        <div class="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500 bg-brand-400"
            :style="{ width: `${store.progress}%` }" />
        </div>
      </div>

      <!-- Swiper Carousel -->
      <div class="flex-1 overflow-hidden relative" id="swipeBox">
        <swiper :modules="modules" :slides-per-view="1" :space-between="0" :loop="store.students.length > 1"
          :navigation="store.students.length > 1" :pagination="{
            clickable: true,
            dynamicBullets: true,
          }" @slide-change="onSlideChange" @swiper="onSwiper" class="student-swiper h-full">
          <swiper-slide v-for="(student, index) in store.students" :key="student.id" class="h-full">
            <div class="h-full overflow-y-auto p-4">
              <!-- Student Card -->
              <div class="bg-white rounded-xl border border-gray-100 p-6">
                <!-- Student Info -->
                <div class="flex items-center gap-4 mb-6">
                  <img :src="resolveImageUrl(student.avatar)"
                    class="w-16 h-16 rounded-full object-cover ring-2 ring-brand-100" @error="handleImageError" />
                  <div class="flex-1">
                    <div class="flex items-center gap-3">
                      <h4 class="text-lg font-bold text-gray-900">{{ student.full_name }}</h4>

                    </div>
                    <p class="text-sm text-gray-500">
                      دانش‌آموز {{ index + 1 }} از {{ store.students.length }}
                    </p>
                  </div>
                  <div class="flex flex-col gap-2">
                    <span class="text-xs px-2 py-0.5 rounded-full"
                      :class="student.has_result ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'">
                      {{ student.has_result ? '✅ ثبت شده' : '⏳ در انتظار' }}
                    </span>

                    <div class="flex items-center gap-2">
                      <button @click="prevSlide" class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <ChevronRightIcon class="w-5 h-5 text-gray-600" />
                      </button>
                      <button @click="nextSlide" class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <ChevronLeftIcon class="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                <!-- Evaluation Criteria -->
                <div class="space-y-3">
                  <p class="text-sm font-bold text-gray-700">معیارهای ارزیابی</p>

                  <div v-for="criterion in store.evaluationCriteria" :key="criterion.id"
                    class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div class="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                      :style="{ backgroundColor: criterion.color + '20', color: criterion.color }">
                      {{ criterion.icon || '📌' }}
                    </div>
                    <div class="flex-1">
                      <p class="text-sm font-medium text-gray-800">{{ criterion.criterion_name }}</p>
                      <p class="text-xs text-gray-500">{{ criterion.criterion_type_label }}</p>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-xs text-gray-400">امتیاز</span>
                      <input type="number" min="0" :max="criterion.max_score"
                        :value="getScoreValue(student.id, criterion.id)"
                        @input="updateScore(student.id, criterion.id, $event)"
                        class="w-16 h-10 rounded-lg border border-gray-200 text-center text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
                        :class="student.has_result ? 'bg-green-50' : 'bg-white'" />
                      <span class="text-xs text-gray-400">/ {{ criterion.max_score }}</span>
                    </div>
                  </div>
                </div>

                <!-- Description -->
                <div class="mt-4">
                  <label class="text-sm font-bold text-gray-700 block mb-1">
                    توضیحات (اختیاری)
                  </label>
                  <textarea v-model="descriptions[student.id]" rows="2"
                    class="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
                    placeholder="توضیحات اضافی برای این دانش‌آموز..." />
                </div>

                <!-- Quick Navigation Dots -->
                <div class="mt-4 flex items-center justify-center gap-1.5">
                  <button v-for="(s, i) in store.students" :key="s.id" @click="goToSlide(i)"
                    class="w-2.5 h-2.5 rounded-full transition-all"
                    :class="i === currentIndex ? 'bg-brand-500 w-6' : 'bg-gray-300 hover:bg-gray-400'" />
                </div>
              </div>
            </div>
          </swiper-slide>
        </swiper>
      </div>

      <!-- Actions -->
      <div class="border-t border-gray-100 pt-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="text-xs text-gray-500">
            {{ completedCount }} از {{ store.students.length }} ثبت شده
          </span>
          <button v-if="hasUnsavedChanges" @click="resetUnsavedChanges"
            class="text-xs text-amber-500 hover:text-amber-700 font-medium transition-colors">
            بازنشانی تغییرات
          </button>
        </div>
        <div class="flex items-center gap-3">
          <button @click="$emit('close')"
            class="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm font-medium text-gray-600">
            انصراف
          </button>
          <button @click="submitAllResults" :disabled="store.submitting || !hasAnyScore"
            class="px-6 py-2 rounded-lg bg-brand-300 hover:bg-brand-400 text-gray-800 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
            <span v-if="store.submitting"
              class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            {{ store.submitting ? 'در حال ثبت...' : 'ثبت همه نتایج' }}
          </button>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { ref, computed, watch, reactive, nextTick } from "vue";
import { useTeacherTasksStore } from "@/stores/teacher/tasks";
import { teacherTasksApi } from "@/api/teacher/tasks.api";
import BaseModal from "@/components/common/BaseModal.vue";
import XIcon from "@/assets/icons/x-circle.svg?component";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg?component";
import ChevronLeftIcon from "@/assets/icons/chevron-left.svg?component";

// Import Swiper
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

const props = defineProps({
  open: { type: Boolean, default: false }
});

const emit = defineEmits(['close']);

const store = useTeacherTasksStore();
const defaultAvatar = ref('/static_images/images/noimage.png');

// Swiper
const modules = [Pagination, Navigation];
const currentIndex = ref(0);
let swiperInstance = null;

// نگهداری تغییرات محلی
const localScores = reactive({});
const descriptions = reactive({});
const hasUnsavedChanges = ref(false);

// ============ Computed ============
const completedCount = computed(() => {
  return store.students.filter(s => s.has_result).length;
});

const hasAnyScore = computed(() => {
  for (const student of store.students) {
    const evals = localScores[student.id];
    if (!evals) continue;
    for (const criterion of store.evaluationCriteria) {
      if (evals[criterion.id] !== undefined && evals[criterion.id] > 0) {
        return true;
      }
    }
  }
  return false;
});

// ============ Swiper Methods ============
function onSwiper(swiper) {
  swiperInstance = swiper;
}

function onSlideChange(swiper) {
  currentIndex.value = swiper.realIndex;
}

function nextSlide() {
  if (swiperInstance) swiperInstance.slideNext();
}

function prevSlide() {
  if (swiperInstance) swiperInstance.slidePrev();
}

function goToSlide(index) {
  if (swiperInstance) swiperInstance.slideTo(index);
}

// ============ Score Methods ============
function getScoreValue(studentId, criterionId) {
  return localScores[studentId]?.[criterionId] ?? 0;
}

function updateScore(studentId, criterionId, event) {
  const value = parseInt(event.target.value);
  const score = isNaN(value) ? 0 : Math.min(Math.max(value, 0), 100);

  if (!localScores[studentId]) {
    localScores[studentId] = {};
  }
  localScores[studentId][criterionId] = score;
  hasUnsavedChanges.value = true;
}

function resetUnsavedChanges() {
  store.students.forEach(student => {
    localScores[student.id] = {};
    descriptions[student.id] = '';
    store.evaluationCriteria.forEach(criterion => {
      const existing = student.evaluations?.find(e =>
        e.evaluation_criterion_id === criterion.id
      );
      localScores[student.id][criterion.id] = existing?.score ?? 0;
    });
  });
  hasUnsavedChanges.value = false;
}

function handleImageError(event) {
  event.target.src = defaultAvatar.value;
}

// ============ Submit Methods ============
async function submitAllResults() {
  const results = store.students.map(student => {
    const evaluations = localScores[student.id];
    if (!evaluations) return null;

    // فقط دانش‌آموزانی که نمره دارند یا قبلاً ثبت شده بودند
    const hasScore = Object.values(evaluations).some(s => s > 0);
    if (!hasScore && !student.has_result) return null;

    return {
      student_id: student.id,
      evaluations: store.evaluationCriteria.map(criterion => ({
        evaluation_criterion_id: criterion.id,
        score: evaluations[criterion.id] || 0
      })),
      description: descriptions[student.id] || ''
    };
  }).filter(Boolean);

  if (results.length === 0) {
    return;
  }

  store.submitting = true;

  try {
    await teacherTasksApi.storeBulkResults({
      task_id: store.recording.taskId,
      results: results
    });

    hasUnsavedChanges.value = false;
    emit('close');
    await store.fetchTasks();
    await store.fetchStatistics();
  } catch (err) {
    // خطا قبلاً در toast نمایش داده می‌شود
  } finally {
    store.submitting = false;
  }
}

// ============ Watch ============
watch(() => store.students, (students) => {
  if (!students || !students.length) return;

  students.forEach(student => {
    localScores[student.id] = {};
    descriptions[student.id] = '';
    store.evaluationCriteria.forEach(criterion => {
      const existing = student.evaluations?.find(e =>
        e.evaluation_criterion_id === criterion.id
      );
      localScores[student.id][criterion.id] = existing?.score ?? 0;
    });
  });
  hasUnsavedChanges.value = false;
}, { immediate: true, deep: true });

// وقتی مودال بسته می‌شود
watch(() => props.open, (isOpen) => {
  if (!isOpen) {
    hasUnsavedChanges.value = false;
    currentIndex.value = 0;
  }
});
</script>

<style scoped>
.student-swiper {
  height: 100%;
  padding-bottom: 10px;
}

.student-swiper :deep(.swiper-pagination) {
  bottom: 0;
  position: relative;
  margin-top: 8px;
}

.student-swiper :deep(.swiper-pagination-bullet) {
  width: 8px;
  height: 8px;
  background: #d1d5db;
  opacity: 1;
}

.student-swiper :deep(.swiper-pagination-bullet-active) {
  background: #f4c542;
  width: 20px;
  border-radius: 4px;
}

.student-swiper :deep(.swiper-button-disabled) {
  opacity: 0.3;
  cursor: not-allowed;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

input[type="number"] {
  -moz-appearance: textfield;
}

.animate-spin {
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
#swipeBox .swiper-button-next,
#swipeBox .swiper-button-prev{
  display: none;
}
</style>