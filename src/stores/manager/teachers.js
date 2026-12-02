import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerTeachersApi } from "@/api/manager/teachers.api";

function normalizeList(resp, keys = []) {
  if (Array.isArray(resp)) return resp;
  if (!resp || typeof resp !== "object") return [];

  const candidates = [
    resp.data,
    resp.result,
    resp.items,
    resp.rows,
    resp.list,
    resp.teachers,
    ...keys.map((k) => resp[k]),
  ];

  for (const c of candidates) {
    if (Array.isArray(c)) return c;
    if (c && typeof c === "object") {
      if (Array.isArray(c.data)) return c.data;
      if (Array.isArray(c.items)) return c.items;
      if (Array.isArray(c.rows)) return c.rows;
    }
  }

  return [];
}

export const useManagerTeachersStore = defineStore("managerTeachers", () => {
  const teachers = ref([]);
  const loading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  // فیلترها
  const searchQuery = ref("");
  const filterActive = ref(null); // null = همه, true = فعال, false = غیرفعال

  const isModalOpen = ref(false);
  const editingTeacher = ref(null);

  const modalMode = computed(() =>
    editingTeacher.value?.id ? "edit" : "create"
  );

  const normalizedTeachers = computed(() =>
    teachers.value.map((item) => ({
      id: item.id,
      first_name: item.first_name ?? "",
      last_name: item.last_name ?? "",
      full_name: `${item.first_name ?? ""} ${item.last_name ?? ""}`.trim(),
      mobile: item.mobile ?? "",
      avatar: item.avatar ?? "",
      avatar_url: item.avatar_url ?? item.avatar ?? "",
      is_active: item.is_active ?? true,
      national_code: item.teacher?.national_code ?? "",
      education: item.teacher?.education ?? "",
      education_field: item.teacher?.education_field ?? "",
      job_history: item.teacher?.job_history ?? "",
      expertise_ids: item.teacher?.expertises?.map(e => e.id) ?? [],
      expertises: item.teacher?.expertises ?? [],
      created_at: item.created_at,
      updated_at: item.updated_at,
    }))
  );

  const filteredTeachers = computed(() => {
    let list = normalizedTeachers.value;

    // فیلتر جستجو
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.trim().toLowerCase();
      list = list.filter(
        (t) =>
          t.first_name?.toLowerCase().includes(q) ||
          t.last_name?.toLowerCase().includes(q) ||
          t.mobile?.includes(q)
      );
    }

    // فیلتر وضعیت فعال
    if (filterActive.value !== null) {
      list = list.filter((t) => t.is_active === filterActive.value);
    }

    return list;
  });

  const totalTeachers = computed(() => teachers.value.length);
  const activeTeachersCount = computed(() =>
    teachers.value.filter((t) => t.is_active).length
  );
  const inactiveTeachersCount = computed(() =>
    teachers.value.filter((t) => !t.is_active).length
  );

  // ============ Actions ============

  async function fetchTeachers(params = {}) {
    loading.value = true;
    error.value = null;

    try {
      const queryParams = { ...params };

      if (searchQuery.value.trim()) {
        queryParams.search = searchQuery.value.trim();
      }

      if (filterActive.value !== null) {
        queryParams.is_active = filterActive.value;
      }

      const resp = await managerTeachersApi.list(queryParams);
      teachers.value = normalizeList(resp, ["teachers", "data"]);
    } catch (err) {
      console.error("fetchTeachers error:", err?.response?.data || err);
      error.value = err?.response?.data?.message || "خطا در دریافت لیست مربیان";
      teachers.value = [];
    } finally {
      loading.value = false;
    }
  }

  function openCreateModal() {
    editingTeacher.value = {
      first_name: "",
      last_name: "",
      mobile: "",
      password: "",
      password_confirmation: "",
      is_active: true,
      national_code: "",
      education: "",
      education_field: "",
      job_history: "",
      expertise_ids: [],
    };
    isModalOpen.value = true;
  }

  function openEditModal(teacher) {
    editingTeacher.value = teacher ? { ...teacher } : null;
    isModalOpen.value = true;
  }

  function closeModal() {
    isModalOpen.value = false;
    editingTeacher.value = null;
  }

  async function addTeacher(payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerTeachersApi.create(payload);
      await fetchTeachers();
      closeModal();
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors ? JSON.stringify(data.errors) : err.message || "خطا در ثبت مربی");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function updateTeacher(id, payload) {
    submitting.value = true;
    error.value = null;

    try {
      await managerTeachersApi.update(id, payload);
      await fetchTeachers();
      closeModal();
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors ? JSON.stringify(data.errors) : err.message || "خطا در ویرایش مربی");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function deleteTeacher(id) {
    if (!confirm("آیا از حذف این مربی اطمینان دارید؟")) return;

    try {
      await managerTeachersApi.remove(id);
      await fetchTeachers();
    } catch (err) {
      const data = err?.response?.data;
      console.error("deleteTeacher error:", data || err);
      error.value = data?.message || "خطا در حذف مربی";
      throw err;
    }
  }

  async function toggleActive(id) {
    try {
      await managerTeachersApi.toggleActive(id);
      await fetchTeachers();
    } catch (err) {
      const data = err?.response?.data;
      console.error("toggleActive error:", data || err);
      error.value = data?.message || "خطا در تغییر وضعیت مربی";
      throw err;
    }
  }

  function applyFilters() {
    fetchTeachers();
  }

  function resetFilters() {
    searchQuery.value = "";
    filterActive.value = null;
    fetchTeachers();
  }

  return {
    // State
    teachers,
    loading,
    submitting,
    error,
    searchQuery,
    filterActive,
    isModalOpen,
    editingTeacher,

    // Computed
    modalMode,
    normalizedTeachers,
    filteredTeachers,
    totalTeachers,
    activeTeachersCount,
    inactiveTeachersCount,

    // Actions
    fetchTeachers,
    openCreateModal,
    openEditModal,
    closeModal,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    toggleActive,
    applyFilters,
    resetFilters,
  };
});