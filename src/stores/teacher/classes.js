import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { teacherClassesApi } from "@/api/teacher/classes.api";

export const useTeacherClassesStore = defineStore("teacherClasses", () => {
  // ============ State ============
  const classes = ref([]);
  const currentClass = ref(null);
  const students = ref([]);
  const todayClasses = ref([]);
  const weeklySchedule = ref({});
  const loading = ref(false);
  const error = ref(null);
  const selectedClassId = ref(null);

  // ============ Computed ============
  const hasClasses = computed(() => classes.value.length > 0);
  const hasTodayClasses = computed(() => todayClasses.value.length > 0);
  const hasStudents = computed(() => students.value.length > 0);

  const classOptions = computed(() => 
    classes.value.map(c => ({
      id: c.id,
      name: c.full_name || c.name
    }))
  );

  const todaySchedule = computed(() => {
    const now = new Date();
    return todayClasses.value.map(cls => ({
      ...cls,
      isPast: cls.end_time && now > new Date(`1970-01-01T${cls.end_time}`),
      isCurrent: cls.start_time && cls.end_time && 
        now >= new Date(`1970-01-01T${cls.start_time}`) && 
        now <= new Date(`1970-01-01T${cls.end_time}`)
    }));
  });

  // ============ Actions ============
  async function fetchClasses() {
    loading.value = true;
    error.value = null;

    try {
      const data = await teacherClassesApi.list();
      classes.value = data || [];
    } catch (err) {
      console.error("fetchClasses error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت کلاس‌ها";
      classes.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchClass(id) {
    loading.value = true;
    error.value = null;

    try {
      const data = await teacherClassesApi.getById(id);
      currentClass.value = data;
      students.value = data?.students || [];
      return data;
    } catch (err) {
      console.error("fetchClass error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت اطلاعات کلاس";
      currentClass.value = null;
      students.value = [];
      return null;
    } finally {
      loading.value = false;
    }
  }

  async function fetchTodayClasses() {
    try {
      const data = await teacherClassesApi.getToday();
      todayClasses.value = data || [];
      return data;
    } catch (err) {
      console.error("fetchTodayClasses error:", err);
      todayClasses.value = [];
      return [];
    }
  }

  async function fetchWeeklySchedule() {
    try {
      const data = await teacherClassesApi.getWeekly();
      weeklySchedule.value = data || {};
      return data;
    } catch (err) {
      console.error("fetchWeeklySchedule error:", err);
      weeklySchedule.value = {};
      return {};
    }
  }

  async function fetchStudents(classId) {
    loading.value = true;
    try {
      const data = await teacherClassesApi.getStudents(classId);
      students.value = data || [];
      return data;
    } catch (err) {
      console.error("fetchStudents error:", err);
      students.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  }

  function selectClass(id) {
    selectedClassId.value = id;
    return fetchClass(id);
  }

  function clearSelectedClass() {
    currentClass.value = null;
    students.value = [];
    selectedClassId.value = null;
  }

  function getStudentIndex(studentId) {
    return students.value.findIndex(s => s.id === studentId);
  }

  function getNextStudent(currentId) {
    const index = getStudentIndex(currentId);
    if (index === -1 || index === students.value.length - 1) return null;
    return students.value[index + 1];
  }

  function getPrevStudent(currentId) {
    const index = getStudentIndex(currentId);
    if (index === -1 || index === 0) return null;
    return students.value[index - 1];
  }

  return {
    // State
    classes,
    currentClass,
    students,
    todayClasses,
    weeklySchedule,
    loading,
    error,
    selectedClassId,

    // Computed
    hasClasses,
    hasTodayClasses,
    hasStudents,
    classOptions,
    todaySchedule,

    // Actions
    fetchClasses,
    fetchClass,
    fetchTodayClasses,
    fetchWeeklySchedule,
    fetchStudents,
    selectClass,
    clearSelectedClass,
    getNextStudent,
    getPrevStudent
  };
});