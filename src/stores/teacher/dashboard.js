import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { teacherDashboardApi } from "@/api/teacher/dashboard.api";

export const useTeacherDashboardStore = defineStore("teacherDashboard", () => {
  // ============ State ============
  const loading = ref(false);
  const error = ref(null);
  const dashboardData = ref({
    today_tasks: [],
    task_stats: {
      total: 0,
      completed: 0,
      completion_percentage: 0,
      doing: 0,
      todo: 0
    },
    today_schedules: {
      current: [],
      upcoming: [],
      past: [],
      total: 0
    },
    recent_activities: [],
    weekly_stats: [],
    today_results_count: 0,
    recent_results: []
  });

  // ============ Computed ============
  const todayTasks = computed(() => dashboardData.value.today_tasks || []);
  const taskStats = computed(() => dashboardData.value.task_stats || {});
  const todaySchedules = computed(() => dashboardData.value.today_schedules || {});
  const recentActivities = computed(() => dashboardData.value.recent_activities || []);
  const weeklyStats = computed(() => dashboardData.value.weekly_stats || []);
  const recentResults = computed(() => dashboardData.value.recent_results || []);

  const hasTasks = computed(() => todayTasks.value.length > 0);
  const hasSchedules = computed(() => todaySchedules.value.total > 0);
  const hasActivities = computed(() => recentActivities.value.length > 0);

  const currentClasses = computed(() => todaySchedules.value.current || []);
  const upcomingClasses = computed(() => todaySchedules.value.upcoming || []);
  const pastClasses = computed(() => todaySchedules.value.past || []);

  // ============ Actions ============
  async function fetchDashboard() {
    loading.value = true;
    error.value = null;

    try {
      const data = await teacherDashboardApi.getDashboard();
      dashboardData.value = data;
    } catch (err) {
      console.error("fetchDashboard error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت اطلاعات داشبورد";
    } finally {
      loading.value = false;
    }
  }

  function getStatusConfig(status) {
    const configs = {
      todo: { label: 'انجام نشده', color: 'gray', bg: 'bg-gray-100', text: 'text-gray-700' },
      doing: { label: 'در حال انجام', color: 'yellow', bg: 'bg-yellow-100', text: 'text-yellow-700' },
      done: { label: 'انجام شده', color: 'green', bg: 'bg-green-100', text: 'text-green-700' },
      closed: { label: 'بسته شده', color: 'blue', bg: 'bg-blue-100', text: 'text-blue-700' }
    };
    return configs[status] || configs.todo;
  }

  function getTypeConfig(type) {
    const configs = {
      routine: { label: 'روتین', icon: '🔄', color: 'purple' },
      once: { label: 'یکبار', icon: '📌', color: 'orange' }
    };
    return configs[type] || configs.once;
  }

  return {
    // State
    loading,
    error,
    dashboardData,

    // Computed
    todayTasks,
    taskStats,
    todaySchedules,
    recentActivities,
    weeklyStats,
    recentResults,
    hasTasks,
    hasSchedules,
    hasActivities,
    currentClasses,
    upcomingClasses,
    pastClasses,

    // Actions
    fetchDashboard,
    getStatusConfig,
    getTypeConfig
  };
});