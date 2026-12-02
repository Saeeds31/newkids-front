<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]" v-if="store.currentClass">
    <!-- Back & Header -->
    <div class="flex items-center gap-4">
      <button @click="goBack" class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
        <ChevronRightIcon class="w-5 h-5 text-gray-600" />
      </button>
      <div>
        <h1 class="text-2xl font-extrabold text-gray-900">
          {{ store.currentClass.class?.full_name || 'کلاس' }}
        </h1>
        <p class="text-sm text-gray-500">{{ store.currentClass.class?.grade_name }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left: Students Swiper -->
      <div class="lg:col-span-2">
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-gray-800 flex items-center gap-2">
              <span class="text-xl">👨‍🎓</span>
              دانش‌آموزان
              <span class="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                {{ store.students.length }}
              </span>
            </h3>
            <div class="flex items-center gap-2">
              <span class="text-xs text-gray-400">
                {{ currentIndex + 1 }} / {{ store.students.length }}
              </span>
            </div>
          </div>

          <div v-if="store.loading" class="text-center py-12">
            <div class="inline-block w-8 h-8 border-3 border-brand-300 border-t-transparent rounded-full animate-spin" />
          </div>

          <div v-else-if="!store.hasStudents" class="text-center py-12">
            <span class="text-4xl">👤</span>
            <p class="text-gray-400 mt-2">هیچ دانش‌آموزی در این کلاس ثبت نشده</p>
          </div>

          <div v-else class="relative">
            <!-- Swiper Carousel -->
            <swiper
              :modules="modules"
              :slides-per-view="1"
              :space-between="0"
              :loop="store.students.length > 1"
              :autoplay="{
                delay: 5000,
                disableOnInteraction: true,
              }"
              :pagination="{
                clickable: true,
                dynamicBullets: true,
              }"
              :navigation="false"
              @slide-change="onSlideChange"
              @swiper="onSwiper"
              class="student-swiper"
            >
              <swiper-slide
                v-for="student in store.students"
                :key="student.id"
              >
                <StudentCard :student="student" />
              </swiper-slide>
            </swiper>

            <!-- Custom Navigation Buttons -->
            <div v-if="store.students.length > 1" class="absolute top-1/2 left-2 right-2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
              <button
                @click="prevSlide"
                class="pointer-events-auto w-10 h-10 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center border border-gray-200"
              >
                <ChevronRightIcon class="w-5 h-5 text-gray-600" />
              </button>
              <button
                @click="nextSlide"
                class="pointer-events-auto w-10 h-10 rounded-full bg-white shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center border border-gray-200"
              >
                <ChevronLeftIcon class="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Schedule -->
      <div class="space-y-6">
        <!-- Today's Schedule -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 class="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <span class="text-xl">📅</span>
            برنامه امروز
          </h3>

          <div v-if="store.currentClass.today_schedules?.length === 0" class="text-center py-6">
            <p class="text-gray-400 text-sm">امروز کلاسی ندارید</p>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="schedule in store.currentClass.today_schedules"
              :key="schedule.id"
              class="flex items-center justify-between p-3 rounded-lg"
              :class="schedule.is_current ? 'bg-green-50 border border-green-200' : 'bg-gray-50'"
            >
              <div>
                <p class="text-sm font-medium text-gray-800">{{ schedule.subject_name }}</p>
                <p class="text-xs text-gray-500">{{ schedule.start_time?.substring(0, 5) }} - {{ schedule.end_time?.substring(0, 5) }}</p>
              </div>
              <span
                v-if="schedule.is_current"
                class="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700"
              >
                در حال برگزاری
              </span>
            </div>
          </div>
        </div>

        <!-- Weekly Schedule -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 class="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <span class="text-xl">🗓️</span>
            برنامه هفتگی
          </h3>

          <div class="space-y-2 max-h-[300px] overflow-y-auto">
            <div
              v-for="(schedules, day) in store.currentClass.schedules_by_day || {}"
              :key="day"
              class="p-2 rounded-lg bg-gray-50"
            >
              <p class="text-xs font-bold text-gray-600 mb-1">{{ getDayLabel(day) }}</p>
              <div v-if="schedules.length === 0" class="text-xs text-gray-400">
                بدون برنامه
              </div>
              <div
                v-for="schedule in schedules"
                :key="schedule.id"
                class="flex items-center justify-between text-xs py-0.5"
              >
                <span class="text-gray-700">{{ schedule.subject_name }}</span>
                <span class="text-gray-400">{{ schedule.start_time?.substring(0, 5) }} - {{ schedule.end_time?.substring(0, 5) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else-if="store.loading" class="text-center py-20">
    <div class="inline-block w-10 h-10 border-4 border-brand-300 border-t-transparent rounded-full animate-spin" />
    <p class="text-gray-400 mt-4">در حال بارگذاری...</p>
  </div>

  <div v-else class="text-center py-20">
    <span class="text-5xl">🔍</span>
    <p class="text-gray-400 mt-4">کلاس مورد نظر یافت نشد</p>
    <button @click="goBack" class="mt-4 text-brand-500 hover:text-brand-700 font-medium">
      بازگشت به لیست کلاس‌ها
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useTeacherClassesStore } from "@/stores/teacher/classes";
import StudentCard from "@/components/teacher/classes/StudentCard.vue";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg?component";
import ChevronLeftIcon from "@/assets/icons/chevron-left.svg?component";

// Import Swiper
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const route = useRoute();
const router = useRouter();
const store = useTeacherClassesStore();

const currentIndex = ref(0);
let swiperInstance = null;

const modules = [Autoplay, Pagination, Navigation];

// ============ Swiper Events ============
function onSwiper(swiper) {
  swiperInstance = swiper;
  console.log('Swiper initialized', swiper);
}

function onSlideChange(swiper) {
  if (swiper.params.loop) {
    currentIndex.value = swiper.realIndex;
  } else {
    currentIndex.value = swiper.activeIndex;
  }
}

function nextSlide() {
  if (swiperInstance) {
    swiperInstance.slideNext();
  } else {
    console.warn('Swiper instance not available');
  }
}

function prevSlide() {
  if (swiperInstance) {
    swiperInstance.slidePrev();
  } else {
    console.warn('Swiper instance not available');
  }
}

// ============ Navigation ============
function goBack() {
  router.push('/teacher/classes');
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

// ============ Lifecycle ============
onMounted(async () => {
  const classId = route.params.id;
  if (classId) {
    await store.selectClass(classId);
    
    // بعد از بارگذاری دانش‌آموزان، Swiper را بروزرسانی کن
    await nextTick();
    if (swiperInstance) {
      swiperInstance.update();
    }
  }
});

onUnmounted(() => {
  if (swiperInstance) {
    swiperInstance.destroy(true, true);
    swiperInstance = null;
  }
});
</script>

<style scoped>
.student-swiper {
  padding-bottom: 30px;
}

.student-swiper :deep(.swiper-pagination) {
  bottom: 0;
  position: relative;
  margin-top: 10px;
}

.student-swiper :deep(.swiper-pagination-bullet) {
  width: 10px;
  height: 10px;
  background: #d1d5db;
  opacity: 1;
}

.student-swiper :deep(.swiper-pagination-bullet-active) {
  background: #f4c542;
  width: 24px;
  border-radius: 5px;
}

.student-swiper :deep(.swiper-button-disabled) {
  opacity: 0.3;
  cursor: not-allowed;
}

/* استایل دکمه‌های ناوبری سفارشی */
.pointer-events-auto {
  pointer-events: auto;
}
</style>