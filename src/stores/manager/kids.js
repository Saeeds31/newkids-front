// src/stores/manager/kids.js
import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { managerStudentsApi } from "@/api/manager/students.api";

export const useManagerKidsStore = defineStore("managerKids", () => {
  const kids = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const selectedKid = ref(null);
  const mode = ref("list"); // 'list' , 'detail'

  const isModalOpen = ref(false);
  const editingKid = ref(null);
  const editingSection = ref("identity");

  const total = computed(() => kids.value.length);
  const isEmpty = computed(() => !loading.value && kids.value.length === 0);
  const modalMode = computed(() => (editingKid.value?.id ? "edit" : "create"));

  // دریافت لیست دانش‌آموزان
  async function fetchKids(params = {}) {
    loading.value = true;
    error.value = null;
    try {
      const resp = await managerStudentsApi.list(params);
      let list = resp.data ?? resp;
      if (list && !Array.isArray(list)) {
        list = list.data || list.students || [];
      }
      kids.value = Array.isArray(list) ? list : [];
    } catch (err) {
      console.error("fetchKids error", err);
      error.value = err.response?.data?.message || "خطا در دریافت لیست کودکان";
      kids.value = [];
    } finally {
      loading.value = false;
    }
  }

  // جستجوی دانش‌آموزان
  async function searchKids(query) {
    loading.value = true;
    error.value = null;
    try {
      const resp = await managerStudentsApi.search(query);
      let list = resp.data ?? resp;
      if (list && !Array.isArray(list)) {
        list = list.data || list.students || [];
      }
      kids.value = Array.isArray(list) ? list : [];
    } catch (err) {
      console.error("searchKids error", err);
      error.value = err.response?.data?.message || "خطا در جستجوی کودکان";
      kids.value = [];
    } finally {
      loading.value = false;
    }
  }

  // دریافت دانش‌آموزان یک کلاس
  async function fetchKidsByClass(classId) {
    loading.value = true;
    error.value = null;
    try {
      const resp = await managerStudentsApi.getByClass(classId);
      let list = resp.data ?? resp;
      if (list && !Array.isArray(list)) {
        list = list.data || list.students || [];
      }
      kids.value = Array.isArray(list) ? list : [];
    } catch (err) {
      console.error("fetchKidsByClass error", err);
      error.value =
        err.response?.data?.message || "خطا در دریافت دانش‌آموزان کلاس";
      kids.value = [];
    } finally {
      loading.value = false;
    }
  }

  // باز کردن مدال ویرایش بخش‌بندی‌شده
  function openCreateModal(section = "identity") {
    editingKid.value = null;
    editingSection.value = section || "identity";
    isModalOpen.value = true;
  }

  function openEditModal(kid, section = "identity") {
    editingKid.value = kid ? { ...kid } : null;
    editingSection.value = section || "identity";
    console.log("in func",editingKid.value,editingSection.value);
    
    isModalOpen.value = true;
  }

  function closeModal() {
    isModalOpen.value = false;
    editingKid.value = null;
    editingSection.value = "identity";
  }

  // تغییر وضعیت نمایش
  function setModeList() {
    mode.value = "list";
    selectedKid.value = null;
  }

  function setModeDetail(kid) {
    mode.value = "detail";
    selectedKid.value = kid;
  }

  function setSelectedKid(kid) {
    selectedKid.value = kid;
  }

  // عملیات CRUD
  async function addKid(payload) {
    const resp = await managerStudentsApi.create(payload);
    const newKid = resp.data ?? resp;
    await fetchKids();
    if (newKid && newKid.id) {
      selectedKid.value = kids.value.find((k) => k.id === newKid.id) || newKid;
    }
  }

  async function updateKid(payload) {
    await managerStudentsApi.update(payload.id, payload);
    await fetchKids();
    if (selectedKid.value?.id === payload.id) {
      selectedKid.value = { ...selectedKid.value, ...payload };
    }
  }

  async function deleteKid(id) {
    if (!confirm("آیا از حذف این کودک اطمینان دارید؟")) return;
    await managerStudentsApi.remove(id);
    await fetchKids();
    if (selectedKid.value?.id === id) {
      setModeList();
    }
  }

  // عملیات بخش‌بندی شده
  async function saveStudentInfo(payload) {
    await managerStudentsApi.saveInfo(payload);
    await fetchKids();
  }

  async function saveMedicalInfo(payload) {
    await managerStudentsApi.saveMedicalInfo(payload);
    await fetchKids();
  }

  async function createDrug(payload) {
    await managerStudentsApi.createDrug(payload);
  }

  async function updateDrug(id, payload) {
    await managerStudentsApi.updateDrug(id, payload);
  }

  async function deleteDrug(id) {
    await managerStudentsApi.deleteDrug(id);
  }

  return {
    kids,
    loading,
    error,
    selectedKid,
    mode,
    isModalOpen,
    editingKid,
    editingSection,
    modalMode,
    total,
    isEmpty,
    fetchKids,
    searchKids,
    fetchKidsByClass,
    openCreateModal,
    openEditModal,
    closeModal,
    setModeList,
    setModeDetail,
    setSelectedKid,
    addKid,
    updateKid,
    deleteKid,
    saveStudentInfo,
    saveMedicalInfo,
    createDrug,
    updateDrug,
    deleteDrug,
  };
});
