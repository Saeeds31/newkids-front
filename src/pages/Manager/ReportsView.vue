<!-- src/pages/Manager/ActivitiesView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header with filters -->
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]">
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span class="text-[clamp(20px,2.2vw,28px)] font-extrabold text-gray-900 leading-none">
          آخرین فعالیت‌ها
        </span>

        <!-- جستجو -->
        <div class="relative">
          <input v-model="store.filters.search" type="text"
            class="h-[clamp(40px,5vh,46px)] min-w-[clamp(150px,20vw,250px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40 placeholder:text-gray-400"
            placeholder="جستجو در فعالیت‌ها..." @keyup.enter="store.applyFilters()" />
          <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

    

        <!-- فیلتر عملیات -->
        <div class="relative">
          <select v-model="store.filters.action"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(100px,12vw,150px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40">
            <option :value="null">همه عملیات</option>
            <option v-for="action in store.uniqueActions" :key="action" :value="action">
              {{ store.getActionConfig(action).icon }} {{ store.getActionConfig(action).label }}
            </option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <!-- فیلتر تاریخ -->
        <div class="flex flex-col md:flex-row items-center gap-2">
          <input v-model="store.filters.date_from" type="date"
            class="h-[clamp(40px,5vh,46px)] w-[140px] rounded-full border border-gray-300 bg-white px-4 text-[clamp(13px,1.4vw,18px)] text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40" />
          <span class="text-gray-400 text-sm">تا</span>
          <input v-model="store.filters.date_to" type="date"
            class="h-[clamp(40px,5vh,46px)] w-[140px] rounded-full border border-gray-300 bg-white px-4 text-[clamp(13px,1.4vw,18px)] text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40" />
        </div>

        <button type="button" @click="store.applyFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2">
          اعمال فیلتر
          <FilterIcon class="shrink-0" />
        </button>

        <button v-if="isFiltered" type="button" @click="store.resetFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(10px,1.5vw,18px)] rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition-colors inline-flex items-center gap-1">
          <XIcon class="w-4 h-4" />
          پاک کردن
        </button>
      </div>

      <div class="flex items-center gap-2 order-2">
        <button @click="store.fetchActivities()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition-colors inline-flex items-center gap-2">
          <RefreshIcon class="w-4 h-4" />
          بروزرسانی
        </button>
      </div>
    </div>

    <!-- Statistics -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p class="text-sm text-gray-500">تعداد کل فعالیت‌ها</p>
        <p class="text-2xl font-bold text-gray-900">{{ store.pagination.total }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p class="text-sm text-gray-500">مدل‌های مختلف</p>
        <p class="text-2xl font-bold text-gray-900">{{ store.uniqueModels.length }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p class="text-sm text-gray-500">عملیات مختلف</p>
        <p class="text-2xl font-bold text-gray-900">{{ store.uniqueActions.length }}</p>
      </div>
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <p class="text-sm text-gray-500">کاربران فعال</p>
        <p class="text-2xl font-bold text-gray-900">
          {{new Set(store.activities.map(a => a.user_id)).size}}
        </p>
      </div>
    </div>

    <!-- Activities List -->
    <div class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]">
        <h3 class="text-sm md:text-base leading-none font-extrabold text-[#111827]">
          لیست فعالیت‌ها
        </h3>
        <div class="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#111827]">
          <span>تعداد :</span>
          <span class="font-extrabold">{{ store.filteredActivities.length }}</span>
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div v-if="store.loading" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          <div class="inline-block w-8 h-8 border-3 border-brand-300 border-t-transparent rounded-full animate-spin" />
          <p class="mt-2">در حال دریافت اطلاعات...</p>
        </div>

        <div v-else-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm">
          {{ store.error }}
        </div>

        <div v-else-if="store.filteredActivities.length === 0"
          class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          <ActivityIcon class="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p class="text-lg font-medium">هیچ فعالیتی یافت نشد</p>
          <p class="text-sm text-gray-400 mt-1">هنوز فعالیتی در سیستم ثبت نشده است</p>
        </div>

        <div v-else class="space-y-3">
          <div v-for="activity in store.filteredActivities" :key="activity.id"
            class="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
            <!-- Avatar / Icon -->
            <div class="flex-shrink-0">
              <div class="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                :class="getAvatarColor(activity)">
                {{ getAvatarIcon(activity) }}
              </div>
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center flex-wrap gap-2">
                <span class="font-bold text-gray-900 text-sm">
                  {{ activity.user ? activity.user.first_name + " " + activity.user.last_name : 'سیستم' }}
                </span>
                <span class="text-xs px-2 py-0.5 rounded-full font-medium"
                  :class="getActionBadgeClass(activity.action)">
                  {{ getActionConfig(activity.action).icon }}
                  {{ getActionConfig(activity.action).label }}
                </span>

                <span class="text-xs text-gray-400">
                  #{{ activity.model_id || '?' }}
                </span>
              </div>

              <p class="text-sm text-gray-700 mt-1">
                {{ activity.description || 'بدون توضیحات' }}
              </p>

              <div class="flex items-center gap-4 mt-2 text-xs text-gray-400">
                <span class="flex items-center gap-1">
                  <ClockIcon class="w-3.5 h-3.5" />
                  {{ formatTime(activity.created_at) }}
                </span>
                <span class="flex items-center gap-1">
                  <UserIcon class="w-3.5 h-3.5" />
                  {{ activity.user ? activity.user.first_name + " " + activity.user.last_name : 'سیستم' }}

                </span>
               
              </div>
            </div>

          </div>
        </div>

        <!-- Pagination -->
        <div v-if="store.pagination.last_page > 1" class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-500">
            نمایش {{ ((store.pagination.current_page - 1) * store.pagination.per_page) + 1 }} -
            {{ Math.min(store.pagination.current_page * store.pagination.per_page, store.pagination.total) }}
            از {{ store.pagination.total }}
          </div>
          <div class="flex items-center gap-1">
            <button @click="store.goToPage(store.pagination.current_page - 1)"
              :disabled="store.pagination.current_page === 1"
              class="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              <ChevronRightIcon class="w-4 h-4" />
            </button>
            <span class="px-3 py-1 text-sm font-medium text-gray-700">
              {{ store.pagination.current_page }} / {{ store.pagination.last_page }}
            </span>
            <button @click="store.goToPage(store.pagination.current_page + 1)"
              :disabled="store.pagination.current_page === store.pagination.last_page"
              class="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
              <ChevronLeftIcon class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";

// Icons
import FilterIcon from "@/assets/icons/filter.svg?component";
import SearchIcon from "@/assets/icons/search.svg?component";
import XIcon from "@/assets/icons/x-circle.svg?component";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?component";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg?component";
import ChevronLeftIcon from "@/assets/icons/chevron-left.svg?component";
import RefreshIcon from "@/assets/icons/refresh.svg?component";
import ClockIcon from "@/assets/icons/clock.svg?component";
import UserIcon from "@/assets/icons/user.svg?component";
import TagIcon from "@/assets/icons/tag.svg?component";
import ActivityIcon from "@/assets/icons/activity.svg?component";
import { useManagerActivitiesStore } from "@/stores/manager/activities";

const store = useManagerActivitiesStore();

const isFiltered = computed(() => {
  return store.filters.search ||
    store.filters.model ||
    store.filters.action ||
    store.filters.date_from ||
    store.filters.date_to ||
    store.filters.user_id;
});

onMounted(() => {
  store.fetchActivities();
});

function getActionConfig(action) {
  return store.getActionConfig(action);
}

function getModelConfig(model) {
  return store.getModelConfig(model);
}

function getActionBadgeClass(action) {
  const config = store.getActionConfig(action);
  const colors = {
    green: 'bg-green-100 text-green-700',
    blue: 'bg-blue-100 text-blue-700',
    red: 'bg-red-100 text-red-700',
    purple: 'bg-purple-100 text-purple-700',
    gray: 'bg-gray-100 text-gray-700',
    amber: 'bg-amber-100 text-amber-700',
    teal: 'bg-teal-100 text-teal-700',
    indigo: 'bg-indigo-100 text-indigo-700',
    orange: 'bg-orange-100 text-orange-700',
    pink: 'bg-pink-100 text-pink-700',
    cyan: 'bg-cyan-100 text-cyan-700',
    lime: 'bg-lime-100 text-lime-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    success: 'bg-green-100 text-green-700',
    danger: 'bg-red-100 text-red-700',
  };
  return colors[config.color] || 'bg-gray-100 text-gray-700';
}

function getAvatarColor(activity) {
  const colors = [
    'bg-red-100 text-red-600',
    'bg-blue-100 text-blue-600',
    'bg-green-100 text-green-600',
    'bg-yellow-100 text-yellow-600',
    'bg-purple-100 text-purple-600',
    'bg-pink-100 text-pink-600',
    'bg-indigo-100 text-indigo-600',
    'bg-teal-100 text-teal-600',
    'bg-orange-100 text-orange-600',
    'bg-cyan-100 text-cyan-600',
  ];
  return colors[activity.user_id % colors.length] || colors[0];
}

function getAvatarIcon(activity) {
  if (activity.user?.avatar) return '👤';
  return getModelConfig(activity.model).icon || '📦';
}

function formatTime(date) {
  if (!date) return '';
  const d = new Date(date);
  const now = new Date();
  const diff = now - d;

  if (diff < 60000) return 'لحظاتی پیش';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} دقیقه پیش`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} ساعت پیش`;
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} روز پیش`;

  return d.toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function viewActivity(activity) {
  console.log('View activity:', activity);
  // اینجا می‌توانید به صفحه مربوطه بروید
}
</script>

<style scoped>
.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>