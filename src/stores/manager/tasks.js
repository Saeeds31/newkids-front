import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerTasksApi } from "@/api/manager/tasks.api";
import { toast } from "vue3-toastify";

const STATUS_LABELS = {
  todo: {
    label: "انجام نشده",
    color: "gray",
    bg: "bg-gray-100",
    text: "text-gray-700",
  },
  doing: {
    label: "در حال انجام",
    color: "yellow",
    bg: "bg-yellow-100",
    text: "text-yellow-700",
  },
  done: {
    label: "انجام شده",
    color: "green",
    bg: "bg-green-100",
    text: "text-green-700",
  },
  closed: {
    label: "بسته شده",
    color: "blue",
    bg: "bg-blue-100",
    text: "text-blue-700",
  },
};

const TYPE_LABELS = {
  routine: { label: "روتین", icon: "🔄", color: "purple" },
  once: { label: "یکبار", icon: "📌", color: "orange" },
};

export const useManagerTasksStore = defineStore("managerTasks", () => {
  // ============ State ============
  const tasks = ref([]);
  const task = ref(null);
  const loading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  // داده‌های فرم
  const formData = ref({
    traits: [],
    skills: [],
    classes: [],
    teachers: [],
    colorPalette: [],
  });

  // فیلترها
  const filters = ref({
    status: "all",
    type: "all",
    search: "",
    class_id: null,
    teacher_id: null,
  });

  // آمار
  const summary = ref({
    total: 0,
    todo: 0,
    doing: 0,
    done: 0,
    closed: 0,
    routine: 0,
    once: 0,
  });

  // مودال
  const isModalOpen = ref(false);
  const editingTask = ref(null);
  const modalTab = ref("general");

  // ============ Computed ============
  const modalMode = computed(() => (editingTask.value?.id ? "edit" : "create"));

  const filteredTasks = computed(() => {
    let list = tasks.value;

    if (filters.value.status !== "all") {
      list = list.filter((t) => t.status === filters.value.status);
    }

    if (filters.value.type !== "all") {
      list = list.filter((t) => t.type === filters.value.type);
    }

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q),
      );
    }

    if (filters.value.class_id) {
      list = list.filter((t) =>
        t.task_assignments?.some((a) => a.class_id === filters.value.class_id),
      );
    }

    if (filters.value.teacher_id) {
      list = list.filter((t) =>
        t.task_assignments?.some(
          (a) => a.teacher_id === filters.value.teacher_id,
        ),
      );
    }

    return list;
  });

  const statusOptions = computed(() => {
    return Object.entries(STATUS_LABELS).map(([value, config]) => ({
      value,
      ...config,
    }));
  });

  const typeOptions = computed(() => {
    return Object.entries(TYPE_LABELS).map(([value, config]) => ({
      value,
      ...config,
    }));
  });

  const allCriteria = computed(() => {
    return [...formData.value.traits, ...formData.value.skills];
  });

  // ============ Actions ============

  async function fetchTasks(params = {}) {
    loading.value = true;
    error.value = null;

    try {
      const response = await managerTasksApi.list({
        ...params,
        ...filters.value,
      });
      tasks.value = response?.data || response || [];
    } catch (err) {
      console.error("fetchTasks error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت وظایف";
      tasks.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchTask(id) {
    loading.value = true;
    try {
      const data = await managerTasksApi.getById(id);
      task.value = data;
      return data;
    } catch (err) {
      console.error("fetchTask error:", err);
      toast.error("خطا در دریافت اطلاعات وظیفه");
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function fetchFormData() {
    try {
      const [criteria, assignments, summaryData] = await Promise.all([
        managerTasksApi.getCriteriaOptions(),
        managerTasksApi.getAssignmentOptions(),
        managerTasksApi.getSummary(),
      ]);

      formData.value = {
        ...formData.value,
        ...criteria,
        ...assignments,
      };

      summary.value = summaryData;
    } catch (err) {
      console.error("fetchFormData error:", err);
      toast.error("خطا در دریافت اطلاعات فرم");
    }
  }

  async function fetchSummary() {
    try {
      const data = await managerTasksApi.getSummary();
      summary.value = data;
    } catch (err) {
      console.error("fetchSummary error:", err);
    }
  }

  function openCreateModal() {
    editingTask.value = {
      title: "",
      labels: [],
      color_code: "#FF5733",
      description: "",
      type: "once",
      status: "todo",
      start_date: null,
      end_date: null,
      assignments: [],
      evaluation_criteria: [],
      // برای نوع روتین
      day_of_week: null,
      start_time: null,
      end_time: null,
      duration_days: 1,
      routine_expire_at: null,
    };
    modalTab.value = "general";
    isModalOpen.value = true;
  }

  function openEditModal(task) {
    editingTask.value = { ...task };
    modalTab.value = "general";
    isModalOpen.value = true;
  }

  function closeModal() {
    isModalOpen.value = false;
    editingTask.value = null;
    modalTab.value = "general";
  }

  async function addTask(payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerTasksApi.create(payload);
      await Promise.all([fetchTasks(), fetchSummary()]);
      closeModal();
      toast.success("وظیفه با موفقیت ثبت شد");
    } catch (err) {
      const data = err?.response?.data;
      error.value = data?.message || "خطا در ثبت وظیفه";
      toast.error(error.value);
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function updateTask(id, payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerTasksApi.update(id, payload);
      await Promise.all([fetchTasks(), fetchSummary()]);
      closeModal();
      toast.success("وظیفه با موفقیت بروزرسانی شد");
    } catch (err) {
      const data = err?.response?.data;
      error.value = data?.message || "خطا در بروزرسانی وظیفه";
      toast.error(error.value);
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function deleteTask(id) {
    if (!confirm("آیا از حذف این وظیفه اطمینان دارید؟")) return;

    try {
      await managerTasksApi.remove(id);
      await Promise.all([fetchTasks(), fetchSummary()]);
      toast.success("وظیفه با موفقیت حذف شد");
    } catch (err) {
      const data = err?.response?.data;
      console.error("deleteTask error:", data || err);
      toast.error(data?.message || "خطا در حذف وظیفه");
      throw err;
    }
  }

  function applyFilters() {
    fetchTasks();
  }

  function resetFilters() {
    filters.value = {
      status: "all",
      type: "all",
      search: "",
      class_id: null,
      teacher_id: null,
    };
    fetchTasks();
  }

  function getStatusConfig(status) {
    return STATUS_LABELS[status] || STATUS_LABELS.todo;
  }

  function getTypeConfig(type) {
    return TYPE_LABELS[type] || TYPE_LABELS.once;
  }

  function getColorFromPalette() {
    const colors = formData.value.colorPalette || [
      "#FF5733",
      "#33FF57",
      "#3357FF",
      "#F333FF",
      "#FFD733",
      "#33FFF5",
      "#FF8333",
      "#8E44AD",
      "#E74C3C",
      "#2ECC71",
      "#3498DB",
      "#F39C12",
      "#1ABC9C",
      "#9B59B6",
      "#34495E",
      "#E67E22",
      "#7F8C8D",
      "#16A085",
      "#27AE60",
      "#2980B9",
    ];
    const usedColors = tasks.value.map((t) => t.color_code).filter(Boolean);
    const available = colors.filter((c) => !usedColors.includes(c));
    return available.length > 0 ? available[0] : "#6B7280";
  }
  async function fetchTaskStatistics(taskId) {
    try {
      const data = await managerTasksApi.getStatistics(taskId);
      return data;
    } catch (err) {
      console.error("fetchTaskStatistics error:", err);
      return null;
    }
  }
  return {
    // State
    tasks,
    task,
    loading,
    fetchTaskStatistics,
    submitting,
    error,
    formData,
    filters,
    summary,
    isModalOpen,
    editingTask,
    modalTab,

    // Computed
    modalMode,
    filteredTasks,
    statusOptions,
    typeOptions,
    allCriteria,

    // Actions
    fetchTasks,
    fetchTask,
    fetchFormData,
    fetchSummary,
    openCreateModal,
    openEditModal,
    closeModal,
    addTask,
    updateTask,
    deleteTask,
    applyFilters,
    resetFilters,
    getStatusConfig,
    getTypeConfig,
    getColorFromPalette,
  };
});
