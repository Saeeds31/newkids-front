// src/stores/manager/dashboard.js
import { defineStore } from "pinia";
import { ref, reactive } from "vue";
import axios from "axios";

const BASE_URL = "https://api.newkids.ir/api/v1/";

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export const useManagerDashboardStore = defineStore("managerDashboard", () => {
  // ============ State ============
  const loading = ref(false);
  const error = ref(null);
  const filters = reactive({
    start_date: null,
    end_date: null,
  });

  // ============ آمار کلی ============
  const stats = ref({
    total_tasks: 0,
    completed_tasks_today: 0,
    completed_tasks_today_percent: 0,
    active_teachers: 0,
    new_registrations: 0,
    total_students: 0,
  });

  // ============ داده‌های تسک‌ها ============
  const taskStats = ref({
    total: 0,
    once: {
      total: 0,
      completed: 0,
      completion_percentage: 0,
    },
    status_distribution: {
      todo: 0,
      doing: 0,
      done: 0,
      closed: 0,
    },
    active_tasks: [],
  });

  // ============ داده‌های مربیان ============
  const teacherStats = ref({
    active_count: 0,
  });

  // ============ داده‌های دانش‌آموزان ============
  const studentStats = ref({
    total: 0,
    new_registrations: 0,
    monthly_registrations: {
      categories: [],
      series: [],
    },
    class_distribution: {
      labels: [],
      series: [],
    },
  });

  // ============ فعالیت‌های اخیر ============
  const recentActivities = ref([]);

  // ============ متدهای API ============
  
  /**
   * دریافت تمام آمار داشبورد
   */
  async function fetchDashboard() {
    loading.value = true;
    error.value = null;

    try {
      // ساخت پارامترهای فیلتر
      const params = {};
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;

      const { data } = await api.get("/manager/dashboard", { params });
      
      if (data.success) {
        const dashboardData = data.data;
        
        // ======== آمار تسک‌ها ========
        taskStats.value = dashboardData.tasks || taskStats.value;
        stats.value.total_tasks = dashboardData.tasks?.total || 0;
        stats.value.completed_tasks_today_percent = dashboardData.tasks?.once?.completion_percentage || 0;
        
        // ======== آمار مربیان ========
        teacherStats.value = dashboardData.teachers || teacherStats.value;
        stats.value.active_teachers = dashboardData.teachers?.active_count || 0;
        
        // ======== آمار دانش‌آموزان ========
        studentStats.value = dashboardData.students || studentStats.value;
        stats.value.total_students = dashboardData.students?.total || 0;
        stats.value.new_registrations = dashboardData.students?.new_registrations || 0;
        
        // ======== فعالیت‌های اخیر ========
        recentActivities.value = dashboardData.recent_activities || [];
        
        // ======== ذخیره فیلترهای اعمال شده ========
        if (dashboardData.filters) {
          filters.start_date = dashboardData.filters.start_date;
          filters.end_date = dashboardData.filters.end_date;
        }
      } else {
        error.value = data.message || "خطا در دریافت اطلاعات";
      }
      
    } catch (err) {
      console.error("❌ خطا در دریافت آمار:", err);
      error.value = err.response?.data?.message || "خطا در دریافت آمار";
    } finally {
      loading.value = false;
    }
  }

  /**
   * تنظیم فیلتر تاریخ
   */
  function setDateFilter(startDate, endDate) {
    filters.start_date = startDate;
    filters.end_date = endDate;
    fetchDashboard(); // بارگذاری مجدد با فیلتر جدید
  }

  /**
   * بازنشانی فیلترها
   */
  function resetFilters() {
    filters.start_date = null;
    filters.end_date = null;
    fetchDashboard();
  }

  /**
   * دریافت فقط آمار دانش‌آموزان (برای نمودارها)
   */
  async function fetchStudentStats() {
    loading.value = true;
    try {
      const params = {};
      if (filters.start_date) params.start_date = filters.start_date;
      if (filters.end_date) params.end_date = filters.end_date;

      const { data } = await api.get("/manager/dashboard/students", { params });
      
      if (data.success) {
        studentStats.value = data.data;
        stats.value.total_students = data.data.total || 0;
        stats.value.new_registrations = data.data.new_registrations || 0;
      }
    } catch (err) {
      console.error("❌ خطا در دریافت آمار دانش‌آموزان:", err);
    } finally {
      loading.value = false;
    }
  }

  /**
   * دریافت فقط فعالیت‌های اخیر
   */
  async function fetchRecentActivities(limit = 10) {
    try {
      const { data } = await api.get(`/manager/dashboard/activities?limit=${limit}`);
      if (data.success) {
        recentActivities.value = data.data;
      }
    } catch (err) {
      console.error("❌ خطا در دریافت فعالیت‌ها:", err);
    }
  }

  return {
    // State
    loading,
    error,
    filters,
    stats,
    taskStats,
    teacherStats,
    studentStats,
    recentActivities,
    
    // Actions
    fetchDashboard,
    fetchStudentStats,
    fetchRecentActivities,
    setDateFilter,
    resetFilters,
  };
});