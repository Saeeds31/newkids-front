<!-- src/pages/Manager/KidsView.vue -->
<template>
  <div class="space-y-5">
    <!-- حالت جزئیات -->
    <StudentDetailView v-if="store.mode === 'detail'" :kid="store.selectedKid" @back="store.setModeList"
      @edit="handleEditSection" @editData="handleEditFromCard" />

    <!-- حالت لیست -->
    <template v-else>
      <!-- نوار فیلتر و دکمه‌ها -->
      <div
        class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
        <!-- فیلترها -->
        <div class="flex items-center gap-2 flex-wrap">
          <span class="text-[clamp(20px,2.2vw,22px)] font-extrabold text-gray-900 leading-none">
            فیلتر:
          </span>

          <button
            class="h-9 px-3 rounded-full border border-gray-500 text-xs text-gray-600 flex items-center gap-1 hover:bg-gray-50">
            سال ثبت نام
          </button>

          <button
            class="h-9 px-3 rounded-full border border-gray-500 text-xs text-gray-600 flex items-center gap-1 hover:bg-gray-50">
            سن
          </button>

          <div class="relative">
            <input v-model="search" type="text" placeholder="جستجو..."
              class="h-9 rounded-full border border-gray-500 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70" />
          </div>

          <button
            class="flex items-center gap-1 h-9 px-4 rounded-full bg-amber-400 text-xs font-medium hover:bg-amber-500">
            اعمال فیلتر
            <FilterIcon class="shrink-0 w-5 h-5" />
          </button>
        </div>

        <!-- افزودن دانش آموز -->
        <button type="button"
          class="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-sm font-medium px-4 py-2.5 rounded-full shadow-sm"
          @click="onAddKid">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          افزودن دانش آموز
        </button>
      </div>

      <!-- هدر تعداد -->
      <div class="flex items-center justify-between bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-3">
        <button
          class="flex items-center gap-2 text-sm font-bold text-gray-700 px-3 py-1.5 rounded-full hover:bg-amber-100">
          <span class="bg-brand-400 rounded-full p-2">
            <mKids class="shrink-0 w-5 h-5" />
          </span>
          تمام کودکان
        </button>
        <p class="text-sm font-bold text-gray-800">
          تعداد کل کودکان :
          <span class="font-bold text-gray-900">{{ total }}</span>
        </p>
      </div>

      <!-- محتوا -->
      <div v-if="loading" class="flex justify-center py-10">
        <span class="text-sm text-gray-500">در حال بارگذاری...</span>
      </div>

      <div v-else-if="isEmpty" class="flex flex-col items-center py-16 gap-4">
        <p class="text-sm text-gray-500">هنوز هیچ دانش‌آموزی ثبت نشده است.</p>
        <button
          class="flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm"
          @click="onAddKid">
          افزودن دانش آموز
        </button>
      </div>

      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StudentCard v-for="kid in filteredKids" :key="kid.id" :kid="kid" @view="handleView" @edit="handleEditFromCard"
          @delete="handleDelete" />
      </div>
    </template>

    <!-- مدال -->
    <StudentFormModal :open="isModalOpen" :editing-kid="editingKid" @close="closeModal" @save="handleSave"
      @edit="handleEditFromCard" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { storeToRefs } from "pinia";
import { useManagerKidsStore } from "@/stores/manager/kids";
import { managerStudentsApi } from "@/api/manager/students.api";
import StudentCard from "@/components/manager/kids/StudentCard.vue";
import FilterIcon from "@/assets/icons/filter.svg?component";
import mKids from "@/assets/icons/manager/03.svg?component";
import StudentFormModal from "@/components/manager/kids/StudentFormModal.vue";
import StudentDetailView from "@/components/manager/kids/StudentDetailView.vue";

const store = useManagerKidsStore();

const search = ref("");
const detailLoading = ref(false);

const {
  kids,
  loading,
  isEmpty,
  total,
  selectedKid,
  mode,
  isModalOpen,
  editingKid,
} = storeToRefs(store);

onMounted(() => {
  store.fetchKids();
});

/**
 * کلیک روی دکمهٔ «ویرایش» در کارت دانش‌آموز
 * ابتدا اطلاعات کامل را از API دریافت کرده، سپس به صفحهٔ جزئیات می‌رود.
 */
async function handleEditFromCard(kid) {
  console.log("handleEditFromCard", "into", kid);
  let id = null;
  if (kid.id) {
    id = kid.id;
  } else if (kid.data) {
    if (kid.data.student) {
      id = kid.data.student.id;
    } else if (kid.data.data) {
      if (kid.data.data.student) {
        id = kid.data.data.student.id
      }
    } else if (kid.data.student_id) {
      id = kid.data.student_id
    }
  } else if (kid.student) {
    id = kid.student.id
  }
  try {
    detailLoading.value = true;
    const response = await managerStudentsApi.getById(id);
    // استخراج شیء دانش‌آموز از ساختار پاسخ
    let fullKid = response?.data ?? response;
    // اگر شیء در یک کلید تودرتو قرار دارد (مثلاً response.data.student)
    fullKid = fullKid?.student || fullKid?.kid || fullKid;
    store.setModeDetail(fullKid);
  } catch (error) {
    console.error("خطا در دریافت اطلاعات کامل دانش‌آموز:", error);
    // در صورت خطا، با همان دادهٔ موجود در لیست ادامه می‌دهیم
    store.setModeDetail(kid);
  } finally {
    detailLoading.value = false;
  }
}

/**
 * کلیک روی دکمهٔ «ویرایش اطلاعات» یک بخش در StudentDetailView
 * باز کردن مودال مخصوص همان بخش با دادهٔ کامل (که از قبل در selectedKid است).
 */
function handleEditSection(kid, sectionKey) {
  console.log("infather", kid, sectionKey);

  store.openEditModal(kid, sectionKey);
}

const filteredKids = computed(() => {
  const list = kids.value;

  if (!search.value.trim()) return list;

  const s = search.value.trim().toLowerCase();

  return list.filter((k) => {
    const fullName = `${k.first_name || ""} ${k.last_name || ""}`.toLowerCase();
    const parentMobile = (
      k.parent?.mobile ||
      k.parent_mobile ||
      ""
    ).toLowerCase();
    const nationalCode = (k.national_code || "").toLowerCase();

    return (
      fullName.includes(s) ||
      parentMobile.includes(s) ||
      nationalCode.includes(s)
    );
  });
});

function onAddKid() {
  // یک شیء موقت با id=null برای حالت ایجاد
  const tempKid = {
    id: null,
    first_name: "",
    last_name: "",
    nickname: "",
    gender: "",
    national_code: "",
    identity_code: "",
    birth_date: "",
    birth_place: "",
    avatar: "",
    parent_first_name: "",
    parent_last_name: "",
    parent_job: "",
    mother_first_name: "",
    mother_job: "",
    mother_education: "",
    siblings_count: null,
    siblings_order: "",
    parent_mobile: "",
    mother_mobile: "",
    home_phone: "",
    address: "",
  };
  store.setModeDetail(tempKid);
}

function closeModal() {
  store.closeModal();
}

function handleSave(payload) {
  if (payload.id) {
    store.updateKid(payload);
  } else {
    store.addKid(payload);
  }

  store.closeModal();
}

function handleView(kid) {
  store.setModeDetail(kid);
}

function handleDelete(kid) {
  if (!confirm("آیا از حذف این کودک اطمینان دارید؟")) return;
  store.deleteKid(kid.id);
}
</script>
