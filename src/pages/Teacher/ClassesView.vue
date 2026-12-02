<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 class="text-2xl font-extrabold text-gray-900">کلاس‌های من</h1>
          <p class="text-sm text-gray-500 mt-1">مشاهده و مدیریت کلاس‌های تدریسی</p>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-sm text-gray-500">
            تعداد کلاس‌ها: <span class="font-bold text-gray-900">{{ store.classes.length }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Today Classes -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-gray-800 flex items-center gap-2">
          <span class="text-xl">📅</span>
          کلاس‌های امروز
          <span class="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
            {{ store.todayClasses.length }}
          </span>
        </h3>
        <button class="text-xs text-brand-500 hover:text-brand-700 font-medium transition-colors">
          مشاهده همه →
        </button>
      </div>

      <div v-if="store.loading" class="space-y-3">
        <div v-for="i in 2" :key="i" class="animate-pulse">
          <div class="h-16 bg-gray-100 rounded-xl"></div>
        </div>
      </div>

      <div v-else-if="!store.hasTodayClasses" class="text-center py-8">
        <span class="text-4xl">🎉</span>
        <p class="text-gray-400 mt-2">امروز کلاسی ندارید</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="cls in store.todaySchedule"
          :key="cls.id"
          @click="viewClass(cls.class_id)"
          class="flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all hover:shadow-md"
          :class="{
            'border-green-200 bg-green-50/30': cls.is_current,
            'border-blue-200 bg-blue-50/30': !cls.is_current && !cls.is_past,
            'border-gray-200 bg-gray-50/30': cls.is_past
          }"
        >
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-full flex items-center justify-center text-sm"
              :class="{
                'bg-green-100 text-green-600': cls.is_current,
                'bg-blue-100 text-blue-600': !cls.is_current && !cls.is_past,
                'bg-gray-100 text-gray-400': cls.is_past
              }"
            >
              {{ cls.subject_name?.charAt(0) || '📚' }}
            </div>
            <div>
              <p class="text-sm font-medium text-gray-800">{{ cls.class_name }}</p>
              <p class="text-xs text-gray-500">{{ cls.subject_name }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="text-sm font-bold text-gray-800">
              {{ cls.start_time?.substring(0, 5) }}
            </p>
            <p class="text-xs text-gray-400">
              {{ cls.end_time?.substring(0, 5) }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- All Classes Grid -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <h3 class="font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span class="text-xl">🏫</span>
        همه کلاس‌ها
      </h3>

      <div v-if="store.loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div v-for="i in 3" :key="i" class="animate-pulse">
          <div class="h-48 bg-gray-100 rounded-xl"></div>
        </div>
      </div>

      <div v-else-if="!store.hasClasses" class="text-center py-12">
        <span class="text-5xl">📚</span>
        <p class="text-gray-400 mt-3">شما در هیچ کلاسی تدریس نمی‌کنید</p>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ClassCard
          v-for="cls in store.classes"
          :key="cls.id"
          :class-item="cls"
          @click="viewClass(cls.id)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useTeacherClassesStore } from "@/stores/teacher/classes";
import ClassCard from "@/components/teacher/classes/ClassCard.vue";

const router = useRouter();
const store = useTeacherClassesStore();

onMounted(async () => {
  await Promise.all([
    store.fetchClasses(),
    store.fetchTodayClasses()
  ]);
});

function viewClass(classId) {
  router.push(`/teacher/classes/${classId}`);
}
</script>