import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { parentDashboardApi } from "@/api/parent/dashboard.api";

export const useParentDashboardStore = defineStore("parentDashboard", () => {
  // ============ State ============
  const children = ref([]);
  const summary = ref({
    total_children: 0,
    total_tasks: 0,
    completed_tasks: 0,
    completion_percentage: 0
  });
  const selectedChild = ref(null);
  const loading = ref(false);
  const error = ref(null);

  // ============ Computed ============
  const hasChildren = computed(() => children.value.length > 0);
  const totalChildren = computed(() => children.value.length);
  const selectedChildData = computed(() => selectedChild.value);

  // ============ Actions ============
  async function fetchDashboard() {
    loading.value = true;
    error.value = null;

    try {
      const data = await parentDashboardApi.getDashboard();
      children.value = data.children || [];
      summary.value = data.summary || {
        total_children: 0,
        total_tasks: 0,
        completed_tasks: 0,
        completion_percentage: 0
      };
    } catch (err) {
      console.error("fetchDashboard error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت اطلاعات";
      children.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchChildDetail(childId) {
    loading.value = true;
    try {
      const data = await parentDashboardApi.getChildDetail(childId);
      selectedChild.value = data;
      return data;
    } catch (err) {
      console.error("fetchChildDetail error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت اطلاعات فرزند";
      return null;
    } finally {
      loading.value = false;
    }
  }

  function selectChild(childId) {
    return fetchChildDetail(childId);
  }

  function clearSelectedChild() {
    selectedChild.value = null;
  }

  function getChildById(childId) {
    return children.value.find(c => c.info?.id === childId);
  }

  return {
    // State
    children,
    summary,
    selectedChild,
    loading,
    error,

    // Computed
    hasChildren,
    totalChildren,
    selectedChildData,

    // Actions
    fetchDashboard,
    fetchChildDetail,
    selectChild,
    clearSelectedChild,
    getChildById
  };
});