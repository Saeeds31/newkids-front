import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerActivitiesApi } from "@/api/manager/activities.api";

const ACTION_LABELS = {
  store_task: { label: "ایجاد وظیفه", color: "green", icon: "➕" },
  update_task: { label: "ویرایش وظیفه", color: "blue", icon: "✏️" },
  delete_task: { label: "حذف وظیفه", color: "red", icon: "🗑️" },
  store_results: { label: "ذخیره نتیجه", color: "green", icon: "🔄" },
  update_status: { label: "تغییر وضعیت", color: "orange", icon: "🔄" },
  login: { label: "ورود", color: "purple", icon: "🔑" },
  // تا بالا در بک پیاده سازی شده
  logout: { label: "خروج", color: "gray", icon: "🚪" },
  assign: { label: "اختصاص", color: "amber", icon: "📋" },
  complete: { label: "تکمیل", color: "teal", icon: "✅" },
  view: { label: "مشاهده", color: "indigo", icon: "👁️" },
  toggle_active: { label: "تغییر وضعیت", color: "orange", icon: "🔄" },
  upload: { label: "آپلود", color: "pink", icon: "📤" },
  download: { label: "دانلود", color: "cyan", icon: "📥" },
  comment: { label: "نظر", color: "lime", icon: "💬" },
  register: { label: "ثبت نام", color: "emerald", icon: "📝" },
  approve: { label: "تایید", color: "success", icon: "✅" },
  reject: { label: "رد", color: "danger", icon: "❌" },
};

const MODEL_LABELS = {
  '': { label: "کاربر", icon: "👤" },
  Teacher: { label: "مربی", icon: "👨‍🏫" },
  Student: { label: "دانش‌آموز", icon: "👦" },
  Class: { label: "کلاس", icon: "🏫" },
  Task: { label: "وظیفه", icon: "📋" },
  TaskAssignment: { label: "انتساب وظیفه", icon: "📎" },
  TaskResults: { label: "نتیجه وظیفه", icon: "📊" },
  TaskEvaluationCriteria: { label: "معیار ارزیابی", icon: "📐" },
  RoutineSchedules: { label: "زمان‌بندی روتین", icon: "🔄" },
  Message: { label: "پیام", icon: "💬" },
  Notification: { label: "اعلان", icon: "🔔" },
  Grade: { label: "پایه", icon: "📚" },
  Subject: { label: "درس", icon: "📖" },
  Skill: { label: "مهارت", icon: "🎯" },
  Trait: { label: "ویژگی", icon: "🧠" },
  Wallet: { label: "کیف پول", icon: "💰" },
};

export const useManagerActivitiesStore = defineStore(
  "managerActivities",
  () => {
    // ============ State ============
    const activities = ref([]);
    const loading = ref(false);
    const error = ref(null);
    const pagination = ref({
      current_page: 1,
      last_page: 1,
      per_page: 20,
      total: 0,
    });

    // فیلترها
    const filters = ref({
      user_id: null,
      model: null,
      action: null,
      search: "",
      date_from: null,
      date_to: null,
    });

    // ============ Computed ============
    const filteredActivities = computed(() => {
      let list = activities.value;

      if (filters.value.search) {
        const q = filters.value.search.toLowerCase();
        list = list.filter(
          (a) =>
            a.description?.toLowerCase().includes(q) ||
            a.user?.first_name?.toLowerCase().includes(q) ||
            a.user?.last_name?.toLowerCase().includes(q),
        );
      }

      if (filters.value.date_from) {
        list = list.filter(
          (a) => new Date(a.created_at) >= new Date(filters.value.date_from),
        );
      }

      if (filters.value.date_to) {
        list = list.filter(
          (a) => new Date(a.created_at) <= new Date(filters.value.date_to),
        );
      }

      return list;
    });

    const uniqueModels = computed(() => {
      const models = new Set(
        activities.value.map((a) => a.model).filter(Boolean),
      );
      return Array.from(models);
    });

    const uniqueActions = computed(() => {
      const actions = new Set(
        activities.value.map((a) => a.action).filter(Boolean),
      );
      return Array.from(actions);
    });

    // ============ Actions ============

    async function fetchActivities(params = {}) {
      loading.value = true;
      error.value = null;

      try {
        const queryParams = {
          ...params,
          ...filters.value,
        };

        // حذف فیلدهای خالی
        Object.keys(queryParams).forEach((key) => {
          if (
            queryParams[key] === null ||
            queryParams[key] === "" ||
            queryParams[key] === undefined
          ) {
            delete queryParams[key];
          }
        });

        const response = await managerActivitiesApi.list(queryParams);

        if (response?.data) {
          activities.value = response.data;
          pagination.value = {
            current_page: response.current_page || 1,
            last_page: response.last_page || 1,
            per_page: response.per_page || 20,
            total: response.total || 0,
          };
        } else {
          activities.value = Array.isArray(response) ? response : [];
        }
      } catch (err) {
        console.error("fetchActivities error:", err);
        error.value = err?.response?.data?.message || "خطا در دریافت فعالیت‌ها";
        activities.value = [];
      } finally {
        loading.value = false;
      }
    }

    async function fetchUserActivities() {
      loading.value = true;
      try {
        const response = await managerActivitiesApi.getUserActivities();

        if (response?.data) {
          activities.value = response.data;
          pagination.value = {
            current_page: response.current_page || 1,
            last_page: response.last_page || 1,
            per_page: response.per_page || 20,
            total: response.total || 0,
          };
        } else {
          activities.value = Array.isArray(response) ? response : [];
        }
      } catch (err) {
        console.error("fetchUserActivities error:", err);
        error.value =
          err?.response?.data?.message || "خطا در دریافت فعالیت‌های کاربر";
        activities.value = [];
      } finally {
        loading.value = false;
      }
    }

    async function fetchModelActivities(model, modelId) {
      loading.value = true;
      try {
        const data = await managerActivitiesApi.getModelActivities(
          model,
          modelId,
        );
        activities.value = data || [];
      } catch (err) {
        console.error("fetchModelActivities error:", err);
        error.value =
          err?.response?.data?.message || "خطا در دریافت فعالیت‌های مدل";
        activities.value = [];
      } finally {
        loading.value = false;
      }
    }

    function getActionConfig(action) {
      return (
        ACTION_LABELS[action] || {
          label: action || "نامشخص",
          color: "gray",
          icon: "📌",
        }
      );
    }

    function getModelConfig(model) {
      return MODEL_LABELS[model] || { label: model || "نامشخص", icon: "📦" };
    }

    function applyFilters() {
      fetchActivities({ page: 1 });
    }

    function resetFilters() {
      filters.value = {
        user_id: null,
        model: null,
        action: null,
        search: "",
        date_from: null,
        date_to: null,
      };
      fetchActivities({ page: 1 });
    }

    function goToPage(page) {
      if (page >= 1 && page <= pagination.value.last_page) {
        fetchActivities({ page });
      }
    }

    return {
      // State
      activities,
      loading,
      error,
      pagination,
      filters,

      // Computed
      filteredActivities,
      uniqueModels,
      uniqueActions,

      // Actions
      fetchActivities,
      fetchUserActivities,
      fetchModelActivities,
      getActionConfig,
      getModelConfig,
      applyFilters,
      resetFilters,
      goToPage,
    };
  },
);
