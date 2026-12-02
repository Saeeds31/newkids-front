<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Welcome Section -->
    <div class="bg-gradient-to-l from-brand-300 to-brand-400 rounded-2xl p-6 text-white shadow-lg">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 class="text-2xl font-extrabold">
            {{ currentTime }}
          </h1>
          <p class="text-brand-50 mt-1">
            {{ greeting }} خوش آمدید
          </p>
        </div>
        <div class="flex items-center gap-3">
          <div class="text-right">
            <p class="text-sm text-brand-50">امروز</p>
            <p class="text-lg font-bold">{{ todayDate }}</p>
          </div>
          <div class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
            {{ getDayEmoji() }}
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        label="کل وظایف"
        :value="store.taskStats.total"
        icon="📋"
        color="blue"
        :loading="store.loading"
      />
      <StatCard
        label="انجام شده"
        :value="`${store.taskStats.completion_percentage}%`"
        icon="✅"
        color="green"
        :loading="store.loading"
      />
      <StatCard
        label="در حال انجام"
        :value="store.taskStats.doing"
        icon="🔄"
        color="yellow"
        :loading="store.loading"
      />
      <StatCard
        label="نتایج امروز"
        :value="store.today_results_count"
        icon="📊"
        color="purple"
        :loading="store.loading"
      />
    </div>

    <!-- Two Column Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left Column: Tasks & Schedules -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Today's Tasks -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-gray-800 flex items-center gap-2">
              <span class="text-xl">📋</span>
              وظایف امروز
              <span class="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                {{ store.todayTasks.length }}
              </span>
            </h3>
            <button
              @click="viewAllTasks"
              class="text-xs text-brand-500 hover:text-brand-700 font-medium transition-colors"
            >
              مشاهده همه →
            </button>
          </div>

          <div v-if="store.loading" class="space-y-3">
            <div v-for="i in 3" :key="i" class="animate-pulse">
              <div class="h-20 bg-gray-100 rounded-xl"></div>
            </div>
          </div>

          <div v-else-if="!store.hasTasks" class="text-center py-8">
            <span class="text-4xl">🎉</span>
            <p class="text-gray-400 mt-2">هیچ وظیفه‌ای برای امروز ندارید</p>
          </div>

          <div v-else class="space-y-3">
            <TaskCard
              v-for="task in store.todayTasks"
              :key="task.id"
              :task="task"
              :status-config="store.getStatusConfig(task.status)"
              :type-config="store.getTypeConfig(task.type)"
              @click="viewTask(task.id)"
            />
          </div>
        </div>

        <!-- Today's Schedules -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-gray-800 flex items-center gap-2">
              <span class="text-xl">📅</span>
              برنامه امروز
              <span class="text-xs bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                {{ store.todaySchedules.total }}
              </span>
            </h3>
          </div>

          <div v-if="store.loading" class="space-y-3">
            <div v-for="i in 2" :key="i" class="animate-pulse">
              <div class="h-16 bg-gray-100 rounded-xl"></div>
            </div>
          </div>

          <div v-else-if="!store.hasSchedules" class="text-center py-8">
            <span class="text-4xl">📚</span>
            <p class="text-gray-400 mt-2">برنامه‌ای برای امروز ندارید</p>
          </div>

          <div v-else class="space-y-4">
            <!-- Current Classes -->
            <div v-if="store.currentClasses.length > 0">
              <p class="text-xs font-medium text-green-600 mb-2">🟢 در حال برگزاری</p>
              <ScheduleCard
                v-for="schedule in store.currentClasses"
                :key="schedule.id"
                :schedule="schedule"
                status="current"
              />
            </div>

            <!-- Upcoming Classes -->
            <div v-if="store.upcomingClasses.length > 0">
              <p class="text-xs font-medium text-blue-600 mb-2">🔵 در پیش رو</p>
              <ScheduleCard
                v-for="schedule in store.upcomingClasses"
                :key="schedule.id"
                :schedule="schedule"
                status="upcoming"
              />
            </div>

            <!-- Past Classes -->
            <div v-if="store.pastClasses.length > 0">
              <p class="text-xs font-medium text-gray-400 mb-2">⚪ برگزار شده</p>
              <ScheduleCard
                v-for="schedule in store.pastClasses"
                :key="schedule.id"
                :schedule="schedule"
                status="past"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Activities & Quick Stats -->
      <div class="space-y-6">
        <!-- Weekly Stats Chart -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 class="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <span class="text-xl">📊</span>
            آمار هفتگی
          </h3>
          
          <div v-if="store.loading" class="space-y-2">
            <div v-for="i in 6" :key="i" class="animate-pulse">
              <div class="h-6 bg-gray-100 rounded"></div>
            </div>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="stat in store.weeklyStats"
              :key="stat.day"
              class="flex items-center gap-3"
            >
              <span class="text-xs w-16 text-gray-500">{{ stat.day_label }}</span>
              <div class="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-500"
                  :style="{
                    width: `${Math.min((stat.count / Math.max(...store.weeklyStats.map(s => s.count), 1)) * 100, 100)}%`,
                    backgroundColor: getBarColor(stat.day)
                  }"
                />
              </div>
              <span class="text-xs font-bold text-gray-700 w-6 text-left">{{ stat.count }}</span>
            </div>
          </div>
        </div>

        <!-- Recent Activities -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-gray-800 flex items-center gap-2">
              <span class="text-xl">🕐</span>
              آخرین فعالیت‌ها
            </h3>
          </div>

          <div v-if="store.loading" class="space-y-3">
            <div v-for="i in 3" :key="i" class="animate-pulse">
              <div class="h-12 bg-gray-100 rounded"></div>
            </div>
          </div>

          <div v-else-if="!store.hasActivities" class="text-center py-8">
            <span class="text-4xl">📭</span>
            <p class="text-gray-400 mt-2">هیچ فعالیتی ثبت نشده</p>
          </div>

          <div v-else class="space-y-3 max-h-[300px] overflow-y-auto">
            <ActivityItem
              v-for="activity in store.recentActivities"
              :key="activity.id"
              :activity="activity"
            />
          </div>
        </div>

        <!-- Recent Results -->
        <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 class="font-bold text-gray-800 flex items-center gap-2 mb-4">
            <span class="text-xl">🏆</span>
            آخرین نتایج ثبت شده
          </h3>

          <div v-if="store.loading" class="space-y-2">
            <div v-for="i in 2" :key="i" class="animate-pulse">
              <div class="h-10 bg-gray-100 rounded"></div>
            </div>
          </div>

          <div v-else-if="store.recentResults.length === 0" class="text-center py-6">
            <p class="text-gray-400 text-sm">هنوز نتیجه‌ای ثبت نکرده‌اید</p>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="result in store.recentResults"
              :key="result.id"
              class="flex items-center justify-between p-2 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div>
                <p class="text-sm font-medium text-gray-800">{{ result.student_name }}</p>
                <p class="text-xs text-gray-500">{{ result.task_title }}</p>
              </div>
              <span class="text-xs text-gray-400">{{ formatTime(result.created_at) }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useTeacherDashboardStore } from "@/stores/teacher/dashboard";

// Components
import StatCard from "@/components/teacher/dashboard/StatCard.vue";
import TaskCard from "@/components/teacher/dashboard/TaskCard.vue";
import ScheduleCard from "@/components/teacher/dashboard/ScheduleCard.vue";
import ActivityItem from "@/components/teacher/dashboard/ActivityItem.vue";
import QuickAction from "@/components/teacher/dashboard/QuickAction.vue";

const router = useRouter();
const store = useTeacherDashboardStore();

// ============ Computed ============
const currentTime = computed(() => {
  const now = new Date();
  return now.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
});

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

// ============ Methods ============
function getDayEmoji() {
  const day = new Date().getDay();
  const emojis = ['😊', '🌞', '🌈', '⭐', '🌸', '🌺', '✨'];
  return emojis[day] || '🌟';
}

function getBarColor(day) {
  const colors = {
    Saturday: '#f59e0b',
    Sunday: '#10b981',
    Monday: '#3b82f6',
    Tuesday: '#8b5cf6',
    Wednesday: '#ef4444',
    Thursday: '#14b8a6'
  };
  return colors[day] || '#6b7280';
}

function formatTime(date) {
  if (!date) return '';
  const d = new Date(date);
  const diff = Date.now() - d.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'لحظاتی پیش';
  if (minutes < 60) return `${minutes} دقیقه پیش`;
  if (hours < 24) return `${hours} ساعت پیش`;
  if (days < 7) return `${days} روز پیش`;
  return d.toLocaleDateString('fa-IR');
}

function viewAllTasks() {
  router.push('/teacher/tasks');
}

function viewTask(taskId) {
  router.push(`/teacher/tasks/${taskId}`);
}

// ============ Quick Actions ============
const quickActions = computed(() => [
  {
    icon: '📝',
    label: 'ثبت نتیجه جدید',
    color: 'green',
    handler: () => router.push('/teacher/results/create')
  },
  {
    icon: '📋',
    label: 'مشاهده وظایف',
    color: 'blue',
    handler: () => router.push('/teacher/tasks')
  },
  {
    icon: '📅',
    label: 'برنامه هفتگی',
    color: 'purple',
    handler: () => router.push('/teacher/schedule')
  },
  {
    icon: '👥',
    label: 'دانش‌آموزان',
    color: 'orange',
    handler: () => router.push('/teacher/students')
  }
]);

// ============ Lifecycle ============
onMounted(() => {
  store.fetchDashboard();
});
</script>