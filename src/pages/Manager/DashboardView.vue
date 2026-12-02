<!-- src/pages/Manager/DashboardView.vue -->
<template>
  <div class="space-y-6">
    <!-- کارت‌های آماری -->
    <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
      <div v-for="card in statCards" :key="card.label" class="rounded-2xl p-5 relative overflow-hidden"
        :class="card.bg">
        <div class="flex items-start justify-between mb-3">
          <button
            class="btn-icon !w-7 !h-7 !rounded-lg bg-transparent border-0 shadow-none text-gray-400 hover:text-gray-600">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
            </svg>
          </button>
          <div class="w-10 h-10 rounded-xl flex items-center justify-center bg-white/60">
            <img :src="card.icon" class="w-5 h-5" :alt="card.label" />
          </div>
        </div>

        <p class="text-xs min-h-[35px] md:min-h-max text-gray-500 mb-1">{{ card.label }}</p>
        <p class="text-2xl font-bold" :class="card.valueColor">
          <span v-if="dashboard.loading" class="inline-block w-16 h-6 bg-gray-200 rounded animate-pulse"></span>
          <span v-else>{{ card.value }}</span>
        </p>

        <div class="flex items-center  gap-2 mt-3">
          <div class="flex items-center gap-1">
            <svg class="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17l9.2-9.2M17 17V7H7" />
            </svg>
            <svg class="w-3 h-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 7l-9.2 9.2M7 7v10h10" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- نمودارها -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

      <!-- نمودار ویژگی‌ها -->
      <div v-if="false" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-gray-800">نمودار ویژگی‌ها</h3>
          <div class="flex gap-2">
            <button @click="chartPeriod1 = 'week'; updateCharts()"
              class="text-xs px-3 py-1.5 rounded-lg transition-colors"
              :class="chartPeriod1 === 'week' ? 'bg-amber-400 text-gray-900 font-semibold' : 'bg-gray-100 text-gray-600'">
              هفته گذشته
            </button>
            <button @click="chartPeriod1 = 'month'; updateCharts()"
              class="text-xs px-3 py-1.5 rounded-lg transition-colors"
              :class="chartPeriod1 === 'month' ? 'bg-amber-400 text-gray-900 font-semibold' : 'bg-gray-100 text-gray-600'">
              ماه گذشته
            </button>
          </div>
        </div>
        <apexchart type="bar" height="220" :options="barChart1Options" :series="barChart1Series" />
      </div>

      <!-- نمودار مهارت‌ها -->
      <div v-if="false" class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-gray-800">نمودار مهارت‌ها</h3>
          <div class="flex gap-2">
            <button @click="chartPeriod2 = 'week'; updateCharts()"
              class="text-xs px-3 py-1.5 rounded-lg transition-colors"
              :class="chartPeriod2 === 'week' ? 'bg-amber-400 text-gray-900 font-semibold' : 'bg-gray-100 text-gray-600'">
              هفته گذشته
            </button>
            <button @click="chartPeriod2 = 'month'; updateCharts()"
              class="text-xs px-3 py-1.5 rounded-lg transition-colors"
              :class="chartPeriod2 === 'month' ? 'bg-amber-400 text-gray-900 font-semibold' : 'bg-gray-100 text-gray-600'">
              ماه گذشته
            </button>
          </div>
        </div>
        <apexchart type="bar" height="220" :options="barChart2Options" :series="barChart2Series" />
      </div>
    </div>

    <!-- جدول آخرین فعالیت‌های سیستم -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div class="flex items-center flex-col md:flex-row justify-between mb-5">
        <h3 class="font-semibold text-gray-800">آخرین فعالیت های سیستم</h3>
        <div class="flex items-center gap-2">
          <!-- انتخاب تاریخ -->
          <button class="btn-secondary" @click="showDatePicker = !showDatePicker">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {{ dateRangeText }}
          </button>

          <!-- دکمه اعمال فیلتر -->
          <button class="btn-primary" @click="applyFilters">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            اعمال فیلتر
          </button>

          <!-- دکمه بازنشانی -->
          <button class="btn-secondary" @click="resetFilters">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-100">
              <th class="text-right pb-3 text-gray-500 font-medium">نوع فعالیت</th>
              <th class="text-right pb-3 text-gray-500 font-medium">انجام دهنده</th>
              <th class="text-right pb-3 text-gray-500 font-medium">توضیحات</th>
              <th class="text-right pb-3 text-gray-500 font-medium">ساعت/تاریخ</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="item in systemActivities" :key="item.id" class="hover:bg-gray-50 transition-colors">
              <td class="min-w-[150px] py-3">
                <span class="text-xs px-2 py-0.5 rounded-full font-medium" :class="getActionBadgeClass(item.action)">
                  {{ getActionConfig(item.action).icon }}
                  {{ getActionConfig(item.action).label }}
                </span>
              </td>
              <td class="py-3">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center">
                    <span class="text-purple-600 text-xs">{{ (item.user_name || 'S')?.charAt(0) }}</span>
                  </div>
                  <span class="text-gray-700 text-xs">{{ item.user_name || 'سیستم' }}</span>
                </div>
              </td>
              <td class="py-3 text-gray-600 min-w-[190px] text-xs">{{ item.description || '-' }}</td>

              <td class="py-3 text-gray-500 min-w-[100px] text-xs">{{ item.time }}</td>
            </tr>
            <tr v-if="systemActivities.length === 0 && !dashboard.loading">
              <td colspan="6" class="py-8 text-center text-gray-400 text-sm">
                هیچ فعالیتی یافت نشد
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- نمودار روند ثبت‌نام + دونات -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">

      <!-- روند ثبت‌نام -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-gray-800">نمودار روند ثبت نام</h3>
          <button class="btn-secondary" @click="changeYear">
            <span>{{ selectedYear }}</span>
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <apexchart v-if="areaChartSeries.length > 0" type="area" height="220" :options="areaChartOptions"
          :series="areaChartSeries" />
        <div v-else class="h-[220px] flex items-center justify-center text-gray-400">
          <span>داده‌ای برای نمایش وجود ندارد</span>
        </div>
      </div>

      <!-- نمودار دونات -->
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-semibold text-gray-800">توزیع کلاس‌ها</h3>
        </div>
        <apexchart v-if="donutSeries.length > 0" type="donut" height="220" :options="donutChartOptions"
          :series="donutSeries" />
        <div v-else class="h-[220px] flex items-center justify-center text-gray-400">
          <span>داده‌ای برای نمایش وجود ندارد</span>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import VueApexCharts from "vue3-apexcharts";
import { useManagerDashboardStore } from "@/stores/manager/dashboard";
import { useManagerActivitiesStore } from "@/stores/manager/activities";

const store = useManagerActivitiesStore();
function getActionConfig(action) {
  return store.getActionConfig(action);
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
const apexchart = VueApexCharts;
const dashboard = useManagerDashboardStore();

// ============ State ============
const chartPeriod1 = ref("week");
const chartPeriod2 = ref("month");
const selectedYear = ref("۱۴۰۶");
const showDatePicker = ref(false);

// ============ Computed ============

// کارت‌های آماری
const statCards = computed(() => [
  {
    label: "کل وظایف",
    value: dashboard.taskStats.total.toLocaleString("fa-IR") || "۰",
    bg: "bg-blue-50",
    icon: "https://newkids.ir/static_images/icons/manager/05.svg",
    valueColor: "text-blue-700",
  },
  {
    label: "وظایف یکباره انجام شده",
    value: dashboard.taskStats.once?.completion_percentage
      ? `${dashboard.taskStats.once.completion_percentage}٪`
      : "۰٪",
    bg: "bg-teal-50",
    icon: "https://newkids.ir/static_images/icons/manager/03.svg",
    valueColor: "text-teal-700",
  },
  {
    label: "مربی فعال",
    value: dashboard.teacherStats.active_count.toLocaleString("fa-IR") || "۰",
    bg: "bg-amber-50",
    icon: "https://newkids.ir/static_images/icons/manager/03.svg",
    valueColor: "text-amber-700",
  },
  {
    label: "ثبت نامی های سال جدید",
    value: `+${dashboard.studentStats.new_registrations.toLocaleString("fa-IR") || "۰"}`,
    bg: "bg-green-50",
    icon: "https://newkids.ir/static_images/icons/manager/02.svg",
    valueColor: "text-green-700",
  },
  {
    label: "کل کودکان",
    value: dashboard.studentStats.total.toLocaleString("fa-IR") || "۰",
    bg: "bg-purple-50",
    icon: "https://newkids.ir/static_images/icons/manager/03.svg",
    valueColor: "text-purple-700",
  },
]);

// فعالیت‌های سیستم (از API)
const systemActivities = computed(() => {
  return dashboard.recentActivities.map(activity => ({
    id: activity.id,
    type: activity.action || activity.model,
    user_name: activity.user_name ?? 'سیستم',
    description: activity.description ?? 'سیستم',
    typeBadge: getActivityBadge(activity.action),
    doer: activity.user_name || 'سیستم',
    avatar: activity.user_avatar,
    class: activity.class_name || '-',
    child: activity.child_name || '-',
    childAvatar: activity.child_avatar,
    time: formatDate(activity.created_at),
    action: activity.action,
    actionClass: 'border border-amber-400 text-amber-600 hover:bg-amber-50',
  }));
});

// نمودار روند ثبت‌نام (از API)
const areaChartOptions = {
  chart: { type: "area", toolbar: { show: false }, fontFamily: "inherit" },
  stroke: { curve: "smooth", width: 2 },
  fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.3, opacityTo: 0.05 } },
  colors: ["#f59e0b"],
  xaxis: {
    categories: dashboard.studentStats.monthly_registrations?.categories ||
      ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"],
    labels: { style: { fontSize: "10px" } },
  },
  yaxis: { labels: { style: { fontSize: "10px" } } },
  grid: { borderColor: "#f1f5f9" },
  dataLabels: { enabled: false },
};

const areaChartSeries = computed(() => {
  const series = dashboard.studentStats.monthly_registrations?.series || [];
  return series.length > 0 ? series : [
    { name: "ثبت‌نام", data: [20, 35, 28, 45, 38, 55, 48, 62, 58, 70, 65, 80] },
  ];
});

// نمودار توزیع کلاس‌ها (از API)
const donutChartOptions = {
  chart: { type: "donut", fontFamily: "inherit" },
  colors: ["#f87171", "#fca5a5", "#fcd34d", "#86efac", "#6ee7b7", "#93c5fd", "#c4b5fd", "#fdba74"],
  labels: dashboard.studentStats.class_distribution?.labels || [],
  legend: { position: "bottom", fontSize: "11px" },
  dataLabels: { enabled: false },
  plotOptions: { pie: { donut: { size: "65%" } } },
};

const donutSeries = computed(() => {
  return dashboard.studentStats.class_distribution?.series || [0];
});

// متن تاریخ فیلتر
const dateRangeText = computed(() => {
  if (dashboard.filters.start_date && dashboard.filters.end_date) {
    return `${formatDate(dashboard.filters.start_date)} - ${formatDate(dashboard.filters.end_date)}`;
  }
  if (dashboard.filters.start_date) {
    return `از ${formatDate(dashboard.filters.start_date)}`;
  }
  if (dashboard.filters.end_date) {
    return `تا ${formatDate(dashboard.filters.end_date)}`;
  }
  return "همه تاریخ‌ها";
});

// ============ Methods ============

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

function getActivityBadge(action) {
  const badges = {
    'create': 'bg-green-100 text-green-700',
    'update': 'bg-blue-100 text-blue-700',
    'delete': 'bg-red-100 text-red-600',
    'login': 'bg-purple-100 text-purple-700',
    'logout': 'bg-gray-100 text-gray-600',
    'assign': 'bg-amber-100 text-amber-700',
    'complete': 'bg-teal-100 text-teal-700',
  };
  return badges[action] || 'bg-gray-100 text-gray-600';
}

function applyFilters() {
  // اینجا می‌توانید یک مودال برای انتخاب تاریخ باز کنید
  // یا مستقیماً فیلتر را اعمال کنید
  dashboard.fetchDashboard();
}

function resetFilters() {
  dashboard.resetFilters();
}

function changeYear() {
  // تغییر سال نمودار
  const years = ['۱۴۰۴', '۱۴۰۵', '۱۴۰۶', '۱۴۰۷'];
  const currentIndex = years.indexOf(selectedYear.value);
  selectedYear.value = years[(currentIndex + 1) % years.length];
}

function updateCharts() {
  // به‌روزرسانی نمودارها بر اساس دوره انتخاب شده
  // می‌توانید درخواست جدید به API بزنید
  console.log('Updating charts for period:', chartPeriod1.value, chartPeriod2.value);
}

// ============ Lifecycle ============

onMounted(() => {
  dashboard.fetchDashboard();
});

// در صورت تغییر فیلترها، دوباره بارگذاری شود
watch(() => dashboard.filters, () => {
  dashboard.fetchDashboard();
}, { deep: true });
</script>