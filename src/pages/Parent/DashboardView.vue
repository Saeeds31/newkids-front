<!-- src/pages/Parent/DashboardView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Welcome Section -->
    <div class="bg-gradient-to-l from-brand-300 to-brand-400 rounded-2xl p-6 text-white shadow-lg">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 class="text-2xl font-extrabold">
            {{ greeting }}
          </h1>
          <p class="text-brand-50 mt-1">
            {{ store.hasChildren ? 'به داشبورد مدیریت فرزندان خوش آمدید' : 'هنوز فرزندی برای شما ثبت نشده است' }}
          </p>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right">
            <p class="text-sm text-brand-50">امروز</p>
            <p class="text-lg font-bold">{{ todayDate }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Summary Cards -->
    <div v-if="store.hasChildren" class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        label="تعداد فرزندان"
        :value="store.summary.total_children"
        icon="👨‍👧‍👦"
        color="blue"
        :loading="store.loading"
      />
      <StatCard
        label="کل وظایف"
        :value="store.summary.total_tasks"
        icon="📋"
        color="purple"
        :loading="store.loading"
      />
      <StatCard
        label="وظایف انجام شده"
        :value="store.summary.completed_tasks"
        icon="✅"
        color="green"
        :loading="store.loading"
      />
      <StatCard
        label="درصد پیشرفت"
        :value="`${store.summary.completion_percentage}%`"
        icon="📊"
        color="orange"
        :loading="store.loading"
      />
    </div>

    <!-- Children Cards -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="child in store.children"
        :key="child.info.id"
        @click="viewChild(child.info.id)"
        class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all cursor-pointer"
      >
        <!-- Child Header -->
        <div class="p-5 border-b border-gray-100">
          <div class="flex items-center gap-4">
            <img
              :src="resolveImageUrl(child.info.avatar)"
              class="w-16 h-16 rounded-full object-cover ring-2 ring-brand-100"
              @error="handleImageError"
            />
            <div class="flex-1">
              <h3 class="text-lg font-extrabold text-gray-900">{{ child.info.full_name }}</h3>
              <p class="text-sm text-gray-500">{{ child.info.class_name }}</p>
              <div class="flex items-center gap-3 mt-1 text-xs text-gray-400">
                <span>{{ child.info.age }} سال</span>
                <span>|</span>
                <span>کد: {{ child.info.student_code || '-' }}</span>
              </div>
            </div>
            <span class="text-xs px-2.5 py-1 rounded-full bg-green-100 text-green-700">
              فعال
            </span>
          </div>
        </div>

        <!-- Body -->
        <div class="p-5 space-y-3">
          <!-- Today Schedules -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <p class="text-xs font-bold text-gray-600">📅 برنامه امروز</p>
              <span class="text-xs text-gray-400">{{ child.today_schedules?.total || 0 }} کلاس</span>
            </div>
            <div v-if="child.today_schedules?.total === 0" class="text-xs text-gray-400">
              امروز کلاسی ندارد
            </div>
            <div v-else class="space-y-1">
              <div
                v-for="schedule in child.today_schedules?.current"
                :key="schedule.id"
                class="flex items-center justify-between text-xs p-2 bg-green-50 rounded-lg border border-green-200"
              >
                <span class="font-medium text-gray-800">{{ schedule.subject_name }}</span>
                <span class="text-green-600">🟢 در حال برگزاری</span>
              </div>
              <div
                v-for="schedule in child.today_schedules?.upcoming"
                :key="schedule.id"
                class="flex items-center justify-between text-xs p-2 bg-blue-50 rounded-lg border border-blue-200"
              >
                <span class="font-medium text-gray-800">{{ schedule.subject_name }}</span>
                <span class="text-blue-600">{{ schedule.start_time?.substring(0, 5) }}</span>
              </div>
            </div>
          </div>

          <!-- Task Progress -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <p class="text-xs font-bold text-gray-600">📊 پیشرفت وظایف</p>
              <span class="text-xs font-bold text-brand-600">{{ child.task_statistics?.completion_percentage || 0 }}%</span>
            </div>
            <div class="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500"
                :style="{
                  width: `${child.task_statistics?.completion_percentage || 0}%`,
                  backgroundColor: child.task_statistics?.completion_percentage >= 70 ? '#10b981' : '#f59e0b'
                }"
              />
            </div>
            <div class="flex items-center justify-between mt-1 text-[10px] text-gray-400">
              <span>✅ {{ child.task_statistics?.completed_tasks || 0 }} انجام شده</span>
              <span>⏳ {{ child.task_statistics?.todo_tasks || 0 }} باقی مانده</span>
            </div>
          </div>

          <!-- Recent Results -->
          <div>
            <div class="flex items-center justify-between mb-1">
              <p class="text-xs font-bold text-gray-600">📝 آخرین نتایج</p>
              <button @click.stop="viewChild(child.info.id)" class="text-xs text-brand-500 hover:text-brand-700">
                مشاهده همه →
              </button>
            </div>
            <div v-if="!child.recent_results?.length" class="text-xs text-gray-400">
              هنوز نتیجه‌ای ثبت نشده است
            </div>
            <div v-else class="space-y-1">
              <div
                v-for="result in child.recent_results?.slice(0, 2)"
                :key="result.id"
                class="flex items-center justify-between text-xs p-2 bg-gray-50 rounded-lg"
              >
                <span class="text-gray-700">{{ result.task_title }}</span>
                <span class="font-bold" :style="{ color: result.color_code }">
                  {{ result.percentage }}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="px-5 py-3 bg-gray-50 border-t border-gray-100">
          <button
            @click.stop="viewChild(child.info.id)"
            class="w-full text-center text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
          >
            مشاهده جزئیات کامل {{ child.info.first_name }}
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!store.hasChildren && !store.loading" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
      <span class="text-6xl">👨‍👧‍👦</span>
      <h3 class="text-xl font-bold text-gray-800 mt-4">هنوز فرزندی ثبت نشده است</h3>
      <p class="text-gray-400 mt-2">برای مشاهده اطلاعات فرزند خود، با مدرسه تماس بگیرید</p>
    </div>

    <!-- Child Detail Modal -->
    <ChildDetailModal
      v-if="store.selectedChild"
      :open="isDetailModalOpen"
      :child="store.selectedChild"
      @close="closeDetailModal"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useParentDashboardStore } from "@/stores/parent/dashboard";
import StatCard from "@/components/parent/dashboard/StatCard.vue";
import ChildDetailModal from "@/components/parent/dashboard/ChildDetailModal.vue";

const router = useRouter();
const store = useParentDashboardStore();
const isDetailModalOpen = ref(false);

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

const todayDate = computed(() => {
  const now = new Date();
  return now.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' });
});

const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 12) return 'صبح بخیر ☀️';
  if (hour < 18) return 'بعد از ظهر بخیر 🌤️';
  return 'شب بخیر 🌙';
});

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

function handleImageError(event) {
  event.target.src = "/static_images/images/noimage.png";
}

async function viewChild(childId) {
  await store.selectChild(childId);
  isDetailModalOpen.value = true;
}

function closeDetailModal() {
  isDetailModalOpen.value = false;
  store.clearSelectedChild();
}

onMounted(() => {
  store.fetchDashboard();
});
</script>