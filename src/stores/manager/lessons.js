// src/stores/manager/lessons.jsimport
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerLessonsApi } from "@/api/manager/lessons.api";

export const useManagerLessonsStore = defineStore("manager-lessons", () => {
  // ---------- داده‌ها ----------
  const lessons = ref([]);
  const loading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  const years = ref([1403, 1404, 1405, 1406]);
  const selectedYear = ref(1405);

  // وضعیت مودال
  const showCreateModal = ref(false);
  const showEditModal = ref(false);
  const editingLesson = ref(null);

  // ---------- محاسبات ----------
  const filteredLessons = computed(() =>
    lessons.value.filter(
      (x) =>
        !selectedYear.value ||
        String(x.academic_year ?? "") === String(selectedYear.value),
    ),
  );

  // ---------- توابع کمکی ----------
  function normalizeListResponse(res) {
    if (Array.isArray(res)) return res;
    if (Array.isArray(res?.data)) return res.data;
    if (Array.isArray(res?.data?.data)) return res.data.data; // ← این خط اضافه شد
    if (Array.isArray(res?.items)) return res.items;
    return [];
  }

  // ---------- عملیات مودال ----------
  function openCreateModal() {
    error.value = null;
    editingLesson.value = null;
    showCreateModal.value = true;
  }

  function openEditModal(lesson) {
    error.value = null;
    editingLesson.value = { ...lesson };
    showEditModal.value = true;
  }

  function closeModal() {
    showCreateModal.value = false;
    showEditModal.value = false;
    editingLesson.value = null;
    error.value = null;
  }

  // ---------- واکشی لیست ----------
  async function fetchLessons(params = {}) {
    loading.value = true;
    error.value = null;
    try {
      const res = await managerLessonsApi.list(params);
      lessons.value = normalizeListResponse(res).map((item) => ({
        id: item.id,
        name: item.name ?? "",
        image: item.image ?? item.image_url ?? "",
        academic_year: item.academic_year ?? selectedYear.value,
      }));
      return lessons.value;
    } catch (err) {
      error.value = err?.response?.data?.message || "خطا در دریافت لیست دروس";
      throw err;
    } finally {
      loading.value = false;
    }
  }

  // ---------- افزودن ----------
  async function addLesson(payload) {
    submitting.value = true;
    error.value = null;
    try {
      const sendPayload = {
        name: String(payload.name ?? "").trim(),
        academic_year: String(payload.academic_year ?? selectedYear.value),
        ...(payload.image instanceof File ? { image: payload.image } : {}),
      };
      const res = await managerLessonsApi.create(sendPayload);
      await fetchLessons();
      return res;
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors
          ? Object.entries(data.errors)
              .map(([field, msg]) =>
                Array.isArray(msg)
                  ? `${field}: ${msg.join(", ")}`
                  : `${field}: ${msg}`,
              )
              .join(" | ")
          : "خطا در ایجاد درس");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  // ---------- ویرایش ----------
  async function updateLesson(id, payload) {
    submitting.value = true;
    error.value = null;
    try {
      const sendPayload = {
        name: String(payload.name ?? "").trim(),
        academic_year: String(payload.academic_year ?? selectedYear.value),
        ...(payload.image instanceof File ? { image: payload.image } : {}),
      };
      const res = await managerLessonsApi.update(id, sendPayload);
      await fetchLessons();
      return res;
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors
          ? Object.entries(data.errors)
              .map(([field, msg]) =>
                Array.isArray(msg)
                  ? `${field}: ${msg.join(", ")}`
                  : `${field}: ${msg}`,
              )
              .join(" | ")
          : "خطا در ویرایش درس");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  // ---------- حذف ----------
  async function deleteLesson(id) {
    submitting.value = true;
    error.value = null;
    try {
      const res = await managerLessonsApi.remove(id);
      lessons.value = lessons.value.filter((x) => x.id !== id);
      return res;
    } catch (err) {
      error.value = err?.response?.data?.message || "خطا در حذف درس";
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  return {
    lessons,
    filteredLessons,
    loading,
    submitting,
    error,
    years,
    selectedYear,
    showCreateModal,
    showEditModal,
    editingLesson,
    fetchLessons,
    addLesson,
    updateLesson,
    deleteLesson,
    openCreateModal,
    openEditModal,
    closeModal,
  };
});
