import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerClassesApi } from "@/api/manager/classes.api";
import { managerGradesApi } from "@/api/manager/grades.api";

function normalizeList(resp, keys = []) {
  if (Array.isArray(resp)) return resp;
  if (!resp || typeof resp !== "object") return [];

  const candidates = [
    resp.data,
    resp.result,
    resp.items,
    resp.rows,
    resp.list,
    resp.grades,
    resp.classes,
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

function toEnglishDigits(v) {
  return String(v ?? "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
}

function normalizeAcademicYear(input) {
  const raw = toEnglishDigits(input).trim();
  const rangeMatch = raw.match(/^(\d{4})\s*-\s*(\d{4})$/);
  if (rangeMatch) return Number(rangeMatch[1]);
  if (/^\d{4}$/.test(raw)) return Number(raw);

  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length >= 4) return Number(digits.slice(0, 4));
  return null;
}

function normalizeClassPayload(payload = {}, { isUpdate = false } = {}) {
  const result = {
    name: String(payload.name ?? "").trim(),
    grade_id: Number(payload.grade_id),
    academic_year: normalizeAcademicYear(payload.academic_year),
  };

  const image = payload.image;

  // فقط وقتی فایل واقعی انتخاب شده ارسال شود
  if (image instanceof File || image instanceof Blob) {
    result.image = image;
  } else if (!isUpdate) {
    // create: اگر تصویر نبود null بفرست
    result.image = image ?? null;
  }
  // update: اگر فایل جدید نیست، image اصلاً فرستاده نشود

  return result;
}

export const useManagerClassesStore = defineStore("managerClasses", () => {
  const classes = ref([]);
  const grades = ref([]);

  const loading = ref(false);
  const gradesLoading = ref(false);
  const submitting = ref(false);
  const error = ref(null);

  // سالی که کاربر در dropdown انتخاب می‌کند (هنوز اعمال نشده)
  const selectedYear = ref("");

  // سالی که واقعاً فیلتر شده (با کلیک دکمه تنظیم می‌شود)
  const appliedYear = ref("");

  const isModalOpen = ref(false);
  const editingClass = ref(null);

  const modalMode = computed(() =>
    editingClass.value?.id ? "edit" : "create",
  );

  const normalizedClasses = computed(() =>
    classes.value.map((item) => ({
      id: item.id,
      name: item.name ?? "",
      image: item.image_url || item.image || item.image_path || "",
      image_url: item.image_url || "",
      academic_year: String(item.academic_year ?? ""),
      grade_id: item.grade_id ?? item.grade?.id ?? null,
      grade_name: item.grade?.name ?? item.grade_name ?? "",
    })),
  );

  // فیلتر بر اساس appliedYear
  const filteredClasses = computed(() => {
    if (!appliedYear.value || appliedYear.value.trim() === "") {
      return normalizedClasses.value;
    }
    const selected = normalizeAcademicYear(appliedYear.value);
    if (!selected) return normalizedClasses.value;
    return normalizedClasses.value.filter(
      (c) => Number(c.academic_year) === Number(selected),
    );
  });

  const years = computed(() => {
    const set = new Set(
      normalizedClasses.value
        .map((c) => String(c.academic_year || "").trim())
        .filter(Boolean),
    );
    if (set.size === 0) set.add("1405");
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  });

  // اعمال فیلتر با کلیک دکمه
  function applyFilter() {
    appliedYear.value = selectedYear.value;
  }

  async function fetchGrades() {
    gradesLoading.value = true;
    try {
      const resp = await managerGradesApi.list();
      const list = normalizeList(resp, ["grades"]);
      grades.value = list.map((g) => ({
        id: Number(g.id),
        name: g.name ?? "",
        level: g.level ?? "",
      }));
    } catch (err) {
      console.error("fetchGrades error:", err?.response?.data || err);
      grades.value = [];
    } finally {
      gradesLoading.value = false;
    }
  }

  async function fetchClasses(params = {}) {
    loading.value = true;
    error.value = null;
    try {
      const resp = await managerClassesApi.list(params);
      classes.value = normalizeList(resp, ["classes"]);
    } catch (err) {
      console.error("fetchClasses error:", err?.response?.data || err);
      error.value =
        err?.response?.data?.message || "خطا در دریافت لیست کلاس‌ها";
      classes.value = [];
    } finally {
      loading.value = false;
    }
  }

  function openCreateModal(defaultYear = null) {
    const year = defaultYear || years.value[0] || "1405";
    editingClass.value = { academic_year: String(year) };
    isModalOpen.value = true;
  }

  function openEditModal(cls) {
    editingClass.value = cls ? { ...cls } : null;
    isModalOpen.value = true;
  }

  function closeModal() {
    isModalOpen.value = false;
    editingClass.value = null;
  }

  async function addClass(payload) {
    submitting.value = true;
    error.value = null;
    try {
      const normalized = normalizeClassPayload(payload, { isUpdate: false });
      if (!normalized.academic_year) throw new Error("سال آکادمی نامعتبر است");
      await managerClassesApi.create(normalized);
      await fetchClasses();
      closeModal();
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors
          ? JSON.stringify(data.errors)
          : err.message || "خطا در ثبت کلاس");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function updateClass(id, payload) {
    submitting.value = true;
    error.value = null;
    try {
      const normalized = normalizeClassPayload(payload, { isUpdate: true });
      if (!normalized.academic_year) throw new Error("سال آکادمی نامعتبر است");

      if (
        !(normalized.image instanceof File || normalized.image instanceof Blob)
      ) {
        delete normalized.image;
      }

      await managerClassesApi.update(id, normalized);
      await fetchClasses();
      closeModal();
    } catch (err) {
      const data = err?.response?.data;
      error.value =
        data?.message ||
        (data?.errors
          ? JSON.stringify(data.errors)
          : err.message || "خطا در ویرایش کلاس");
      throw err;
    } finally {
      submitting.value = false;
    }
  }

  async function deleteClass(id) {
    if (!confirm("آیا از حذف این کلاس اطمینان دارید؟")) return;
    try {
      await managerClassesApi.remove(id);
      await fetchClasses();
    } catch (err) {
      const data = err?.response?.data;
      console.error("deleteClass error:", data || err);
      error.value = data?.message || "خطا در حذف کلاس";
      throw err;
    }
  }

  return {
    classes,
    grades,
    loading,
    gradesLoading,
    submitting,
    error,
    selectedYear,
    appliedYear, // اختیاری (در صورت نیاز به نمایش یا بررسی)
    isModalOpen,
    editingClass,
    modalMode,
    years,
    normalizedClasses,
    filteredClasses,
    applyFilter, // تابع اعمال فیلتر
    fetchGrades,
    fetchClasses,
    openCreateModal,
    openEditModal,
    closeModal,
    addClass,
    updateClass,
    deleteClass,
  };
});
