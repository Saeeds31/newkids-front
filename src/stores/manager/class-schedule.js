import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerClassScheduleApi } from "@/api/manager/class-schedule.api";
import { toast } from "vue3-toastify";

const DAYS = [
  { value: "Saturday", label: "شنبه" },
  { value: "Sunday", label: "یکشنبه" },
  { value: "Monday", label: "دوشنبه" },
  { value: "Tuesday", label: "سه‌شنبه" },
  { value: "Wednesday", label: "چهارشنبه" },
  { value: "Thursday", label: "پنجشنبه" },
];

function normalizeList(resp) {
  if (Array.isArray(resp)) return resp;
  if (!resp || typeof resp !== "object") return [];
  
  const candidates = [resp.data, resp.schedules, resp.items, resp.rows, resp.list];
  
  for (const c of candidates) {
    if (Array.isArray(c)) return c;
  }
  
  return [];
}

export const useManagerClassScheduleStore = defineStore("managerClassSchedule", () => {
  // ============ State ============
  const schedules = ref([]);
  const loading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  // داده‌های فرم
  const formData = ref({
    classes: [],
    teachers: [],
    subjects: [],
  });

  // فیلترها
  const selectedClass = ref(null);
  const selectedDay = ref(null);

  // مودال
  const isModalOpen = ref(false);
  const editingSchedule = ref(null);

  // ============ Computed ============
  const modalMode = computed(() =>
    editingSchedule.value?.id ? "edit" : "create"
  );

  const daysOfWeek = computed(() => DAYS);

  const filteredSchedules = computed(() => {
    let list = schedules.value;

    if (selectedClass.value) {
      list = list.filter(s => s.class_id === selectedClass.value);
    }

    if (selectedDay.value) {
      list = list.filter(s => s.day_of_week === selectedDay.value);
    }

    // مرتب‌سازی بر اساس روز و زمان
    const dayOrder = DAYS.map(d => d.value);
    return [...list].sort((a, b) => {
      if (a.day_of_week !== b.day_of_week) {
        return dayOrder.indexOf(a.day_of_week) - dayOrder.indexOf(b.day_of_week);
      }
      return a.start_time.localeCompare(b.start_time);
    });
  });

  const schedulesGroupedByDay = computed(() => {
    const groups = {};
    DAYS.forEach(day => {
      groups[day.value] = filteredSchedules.value.filter(s => s.day_of_week === day.value);
    });
    return groups;
  });

  // ============ Actions ============

  async function fetchSchedules(params = {}) {
    loading.value = true;
    error.value = null;

    try {
      const resp = await managerClassScheduleApi.list(params);
      schedules.value = normalizeList(resp);
    } catch (err) {
      console.error("fetchSchedules error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت زمان‌بندی";
      schedules.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchFormData() {
    try {
      const data = await managerClassScheduleApi.getFormData();
      formData.value = data;
    } catch (err) {
      console.error("fetchFormData error:", err);
      toast.error("خطا در دریافت اطلاعات فرم");
    }
  }

  async function fetchClassSchedule(classId) {
    loading.value = true;
    try {
      const data = await managerClassScheduleApi.getByClass(classId);
      if (data?.schedules) {
        schedules.value = data.schedules;
      }
    } catch (err) {
      console.error("fetchClassSchedule error:", err);
      toast.error("خطا در دریافت زمان‌بندی کلاس");
    } finally {
      loading.value = false;
    }
  }

  async function fetchFreeTimes(classId, dayOfWeek) {
    try {
      const data = await managerClassScheduleApi.getFreeTimes(classId, dayOfWeek);
      return data?.free_times || [];
    } catch (err) {
      console.error("fetchFreeTimes error:", err);
      return [];
    }
  }

  function openCreateModal() {
    editingSchedule.value = {
      class_id: selectedClass.value || null,
      day_of_week: selectedDay.value || "Saturday",
      start_time: "08:00",
      end_time: "09:30",
    };
    isModalOpen.value = true;
  }

  function openEditModal(schedule) {
    let sc=schedule;
    if(sc.end_time&&sc.end_time.length>5){
      sc.end_time=sc.end_time.slice(0,5)
    }
    if(sc.start_time&&sc.start_time.length>5){
      sc.start_time=sc.start_time.slice(0,5)
    }
    
    editingSchedule.value = sc ? { ...sc } : null;
    isModalOpen.value = true;
  }

  function closeModal() {
    isModalOpen.value = false;
    editingSchedule.value = null;
  }

  async function addSchedule(payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerClassScheduleApi.create(payload);
      await fetchSchedules();
      closeModal();
      toast.success("زمان‌بندی با موفقیت ثبت شد");
    } catch (err) {
      const data = err?.response?.data;
      error.value = data?.message || "خطا در ثبت زمان‌بندی";
      toast.error(error.value);
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function updateSchedule(id, payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerClassScheduleApi.update(id, payload);
      await fetchSchedules();
      closeModal();
      toast.success("زمان‌بندی با موفقیت بروزرسانی شد");
    } catch (err) {
      const data = err?.response?.data;
      error.value = data?.message || "خطا در بروزرسانی زمان‌بندی";
      toast.error(error.value);
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function deleteSchedule(id) {
    if (!confirm("آیا از حذف این زمان‌بندی اطمینان دارید؟")) return;

    try {
      await managerClassScheduleApi.remove(id);
      await fetchSchedules();
      toast.success("زمان‌بندی با موفقیت حذف شد");
    } catch (err) {
      const data = err?.response?.data;
      console.error("deleteSchedule error:", data || err);
      toast.error(data?.message || "خطا در حذف زمان‌بندی");
      throw err;
    }
  }

  function applyFilters() {
    fetchSchedules();
  }

  function resetFilters() {
    selectedClass.value = null;
    selectedDay.value = null;
    fetchSchedules();
  }

  return {
    // State
    schedules,
    loading,
    submitting,
    error,
    formData,
    selectedClass,
    selectedDay,
    isModalOpen,
    editingSchedule,

    // Computed
    modalMode,
    daysOfWeek,
    filteredSchedules,
    schedulesGroupedByDay,

    // Actions
    fetchSchedules,
    fetchFormData,
    fetchClassSchedule,
    fetchFreeTimes,
    openCreateModal,
    openEditModal,
    closeModal,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    applyFilters,
    resetFilters,
  };
});