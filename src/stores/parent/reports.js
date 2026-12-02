import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { parentReportsApi } from "@/api/parent/reports.api";

export const useParentReportsStore = defineStore("parentReports", () => {
  // ============ State ============
  const reports = ref([]);
  const selectedReport = ref(null);
  const children = ref([]);
  const tasks = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const pagination = ref({
    current_page: 1,
    last_page: 1,
    per_page: 20,
    total: 0
  });

  // فیلترها
  const filters = ref({
    child_id: null,
    task_id: null,
    search: ''
  });

  // ============ Computed ============
  const filteredReports = computed(() => {
    let list = reports.value;

    if (filters.value.child_id) {
      list = list.filter(r => r.student_id === filters.value.child_id);
    }

    if (filters.value.task_id) {
      list = list.filter(r => r.task_id === filters.value.task_id);
    }

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase();
      list = list.filter(r =>
        r.task_title?.toLowerCase().includes(q) ||
        r.student_name?.toLowerCase().includes(q)
      );
    }

    return list;
  });

  const hasReports = computed(() => reports.value.length > 0);
  const hasChildren = computed(() => children.value.length > 0);

  // ============ Actions ============
  async function fetchReports(params = {}) {
    loading.value = true;
    error.value = null;

    try {
      const queryParams = {
        ...params,
        ...filters.value
      };

      Object.keys(queryParams).forEach(key => {
        if (queryParams[key] === null || queryParams[key] === '' || queryParams[key] === undefined) {
          delete queryParams[key];
        }
      });

      const response = await parentReportsApi.list(queryParams);
      
      if (response?.data) {
        reports.value = response.data;
        pagination.value = {
          current_page: response.current_page || 1,
          last_page: response.last_page || 1,
          per_page: response.per_page || 20,
          total: response.total || 0
        };
      } else {
        reports.value = Array.isArray(response) ? response : [];
      }
    } catch (err) {
      console.error("fetchReports error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت گزارش‌ها";
      reports.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchChildren() {
    try {
      const data = await parentReportsApi.getChildren();
      children.value = data || [];
    } catch (err) {
      console.error("fetchChildren error:", err);
      children.value = [];
    }
  }

  async function fetchTasksForChild(childId) {
    try {
      const data = await parentReportsApi.getTasksForChild(childId);
      tasks.value = data || [];
    } catch (err) {
      console.error("fetchTasksForChild error:", err);
      tasks.value = [];
    }
  }

  async function fetchReport(id) {
    loading.value = true;
    try {
      const data = await parentReportsApi.getById(id);
      selectedReport.value = data;
      return data;
    } catch (err) {
      console.error("fetchReport error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت گزارش";
      return null;
    } finally {
      loading.value = false;
    }
  }

  function applyFilters() {
    fetchReports({ page: 1 });
  }

  function resetFilters() {
    filters.value = {
      child_id: null,
      task_id: null,
      search: ''
    };
    tasks.value = [];
    fetchReports({ page: 1 });
  }

  function goToPage(page) {
    if (page >= 1 && page <= pagination.value.last_page) {
      fetchReports({ page });
    }
  }

  return {
    // State
    reports,
    selectedReport,
    children,
    tasks,
    loading,
    error,
    pagination,
    filters,

    // Computed
    filteredReports,
    hasReports,
    hasChildren,

    // Actions
    fetchReports,
    fetchChildren,
    fetchTasksForChild,
    fetchReport,
    applyFilters,
    resetFilters,
    goToPage
  };
});