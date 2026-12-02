import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { teacherTasksApi } from "@/api/teacher/tasks.api";
import { toast } from "vue3-toastify";

export const useTeacherTasksStore = defineStore("teacherTasks", () => {
  // ============ State ============
  const tasks = ref([]);
  const currentTask = ref(null);
  const students = ref([]);
  const evaluationCriteria = ref([]);
  const statistics = ref({ total: 0, todo: 0, doing: 0, done: 0 });
  const classes = ref([]);
  const loading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  // فیلترها
  const filters = ref({
    status: "all",
    type: "all",
    class_id: null,
    search: "",
  });

  // وضعیت ثبت نتیجه
  const recording = ref({
    isOpen: false,
    taskId: null,
    currentStudentIndex: 0,
    evaluations: {},
  });

  // ============ Computed ============
  const filteredTasks = computed(() => {
    let list = tasks.value;

    if (filters.value.status !== "all") {
      list = list.filter((t) => t.status === filters.value.status);
    }

    if (filters.value.type !== "all") {
      list = list.filter((t) => t.type === filters.value.type);
    }

    if (filters.value.class_id) {
      list = list.filter((t) => t.class?.id === filters.value.class_id);
    }

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase();
      list = list.filter(
        (t) =>
          t.title?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q),
      );
    }

    return list;
  });

  const hasTasks = computed(() => tasks.value.length > 0);
  const currentStudent = computed(() => {
    if (!students.value.length) return null;
    return students.value[recording.value.currentStudentIndex];
  });

  const isLastStudent = computed(() => {
    return recording.value.currentStudentIndex === students.value.length - 1;
  });

  const progress = computed(() => {
    const total = students.value.length;
    const completed = students.value.filter((s) => s.has_result).length;
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  });

  // ============ Actions ============

  async function fetchTasks() {
    loading.value = true;
    error.value = null;

    try {
      const data = await teacherTasksApi.list(filters.value);
      tasks.value = data || [];
    } catch (err) {
      console.error("fetchTasks error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت وظایف";
      tasks.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchStatistics() {
    try {
      const data = await teacherTasksApi.getStatistics();
      statistics.value = data || { total: 0, todo: 0, doing: 0, done: 0 };
    } catch (err) {
      console.error("fetchStatistics error:", err);
    }
  }

  async function fetchClasses() {
    try {
      const data = await teacherTasksApi.getClasses();
      classes.value = data || [];
    } catch (err) {
      console.error("fetchClasses error:", err);
      classes.value = [];
    }
  }

  async function fetchTaskForRecording(taskId) {
    loading.value = true;
    try {
      const data = await teacherTasksApi.getTaskForRecording(taskId);
      currentTask.value = data.task;
      students.value = data.students || [];
      evaluationCriteria.value = data.evaluation_criteria || [];

      // تنظیم مقادیر اولیه برای ارزیابی‌ها
      recording.value.evaluations = {};
      students.value.forEach((student) => {
        recording.value.evaluations[student.id] = {};
        evaluationCriteria.value.forEach((criterion) => {
          const existing = student.evaluations?.find(
            (e) => e.evaluation_criterion_id === criterion.id,
          );
          recording.value.evaluations[student.id][criterion.id] = {
            score: existing?.score ?? 0,
            criterion_id: criterion.id,
          };
        });
      });

      return data;
    } catch (err) {
      console.error("fetchTaskForRecording error:", err);
      toast.error(
        err?.response?.data?.message || "خطا در دریافت اطلاعات وظیفه",
      );
      return null;
    } finally {
      loading.value = false;
    }
  }

  function openRecording(taskId) {
    recording.value.isOpen = true;
    recording.value.taskId = taskId;
    recording.value.currentStudentIndex = 0;
    fetchTaskForRecording(taskId);
  }

  function closeRecording() {
    recording.value.isOpen = false;
    recording.value.taskId = null;
    recording.value.currentStudentIndex = 0;
    recording.value.evaluations = {};
    currentTask.value = null;
    students.value = [];
    evaluationCriteria.value = [];
  }

  function nextStudent() {
    if (recording.value.currentStudentIndex < students.value.length - 1) {
      recording.value.currentStudentIndex++;
    }
  }

  function prevStudent() {
    if (recording.value.currentStudentIndex > 0) {
      recording.value.currentStudentIndex--;
    }
  }

  function goToStudent(index) {
    if (index >= 0 && index < students.value.length) {
      recording.value.currentStudentIndex = index;
    }
  }

  function updateStudentScore(studentId, criterionId, score) {
    if (!recording.value.evaluations[studentId]) {
      recording.value.evaluations[studentId] = {};
    }
    recording.value.evaluations[studentId][criterionId] = {
      ...recording.value.evaluations[studentId][criterionId],
      score: score,
      criterion_id: criterionId,
    };
  }

  async function submitStudentResult(studentId) {
    const evaluations = recording.value.evaluations[studentId];
    if (!evaluations) return;

    const payload = {
      task_id: recording.value.taskId,
      student_id: studentId,
      evaluations: Object.values(evaluations).map((e) => ({
        evaluation_criterion_id: e.criterion_id,
        score: e.score || 0,
      })),
      description: "",
    };

    submitting.value = true;

    try {
      await teacherTasksApi.storeResult(payload);

      // بروزرسانی وضعیت دانش‌آموز در لیست
      const student = students.value.find((s) => s.id === studentId);
      if (student) {
        student.has_result = true;
      }

      toast.success("نتیجه با موفقیت ثبت شد");

      // حرکت به دانش‌آموز بعدی
      if (!isLastStudent.value) {
        nextStudent();
      } else {
        toast.info("همه دانش‌آموزان ثبت شدند!");
        closeRecording();
        await fetchTasks();
        await fetchStatistics();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || "خطا در ثبت نتیجه");
    } finally {
      submitting.value = false;
    }
  }

  function applyFilters() {
    fetchTasks();
  }

  function resetFilters() {
    filters.value = {
      status: "all",
      type: "all",
      class_id: null,
      search: "",
    };
    fetchTasks();
  }

  function getStatusConfig(status) {
    const configs = {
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
    return configs[status] || configs.todo;
  }

  function getTypeConfig(type) {
    const configs = {
      routine: { label: "روتین", icon: "🔄", color: "purple" },
      once: { label: "یکبار", icon: "📌", color: "orange" },
    };
    return configs[type] || configs.once;
  }
  async function submitAllResults() {
    const results = students.value
      .map((student) => {
        const evaluations = recording.value.evaluations[student.id];
        if (!evaluations) return null;

        return {
          student_id: student.id,
          evaluations: Object.values(evaluations).map((e) => ({
            evaluation_criterion_id: e.criterion_id,
            score: e.score || 0,
          })),
          description: description.value || "",
        };
      })
      .filter(Boolean);

    if (results.length === 0) {
      toast.warning("هیچ نتیجه‌ای برای ثبت وجود ندارد");
      return;
    }

    submitting.value = true;

    try {
      await teacherTasksApi.storeBulkResults({
        task_id: recording.value.taskId,
        results: results,
      });

      toast.success("همه نتایج با موفقیت ثبت شد");
      closeRecording();
      await fetchTasks();
      await fetchStatistics();
    } catch (err) {
      toast.error(err?.response?.data?.message || "خطا در ثبت نتایج");
    } finally {
      submitting.value = false;
    }
  }

  return {
    // State
    tasks,
    currentTask,
    students,
    evaluationCriteria,
    statistics,
    classes,
    loading,
    submitting,
    error,
    filters,
    recording,
    submitAllResults,
    // Computed
    filteredTasks,
    hasTasks,
    currentStudent,
    isLastStudent,
    progress,

    // Actions
    fetchTasks,
    fetchStatistics,
    fetchClasses,
    fetchTaskForRecording,
    openRecording,
    closeRecording,
    nextStudent,
    prevStudent,
    goToStudent,
    updateStudentScore,
    submitStudentResult,
    applyFilters,
    resetFilters,
    getStatusConfig,
    getTypeConfig,
  };
});
