<!-- src/pages/Manager/ClassesView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]">
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span class="text-[clamp(20px,2.2vw,28px)] font-extrabold text-gray-900 leading-none">فیلتر</span>

        <div class="relative">
          <select v-model="store.selectedYear"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(120px,20vw,100px)] rounded-full border border-gray-300 bg-white pr-11 pl-10 text-[clamp(14px,1.4vw,20px)] font-bold text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40">
            <option value="">همه</option>
            <option v-for="y in store.years" :key="y" :value="y">
              سال {{ y }}
            </option>
          </select>
          <span class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-500 text-sm"></span>
        </div>

        <button type="button" @click="store.applyFilter()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2">
          اعمال فیلتر
          <FilterIcon class="shrink-0" />
        </button>
      </div>

      <button @click="onOpenCreate"
        class="order-2 h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-900 font-bold inline-flex justify-center items-center gap-2 transition-colors">
        <AddIcon class="shrink-0" />
        افزودن باغچه جدید
      </button>
    </div>

    <div class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]">
        <h3 class="text-sm md:text-base leading-none font-extrabold text-[#111827]">
          تمام کلاس ها
        </h3>
        <div class="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#111827]">
          <span>تعداد کلاس ها :</span>
          <span class="font-extrabold">{{ store.filteredClasses.length }}</span>
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div v-if="store.loading" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          در حال دریافت اطلاعات...
        </div>
        <div v-else-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm">
          {{ store.error }}
        </div>
        <div v-else-if="store.filteredClasses.length === 0"
          class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          هنوز کلاسی ثبت نشده است.
        </div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[clamp(10px,1.5vw,22px)]">
          <BaseEntityCard v-for="cls in store.filteredClasses" :key="cls.id" :title="cls.name" :image="resolveImageUrl(
            cls.image || cls.image_url || cls.thumbnail || cls.photo,
          )
            " :badge-text="cls.grade_name || 'بدون پایه'" actions-grid-class="grid grid-cols-2 gap-6"
            @imageError="onImgError">
            <template #meta>
              <div class="flex items-center justify-between text-sm text-[#9AA3B2] leading-none">
                <span class="font-medium">سال آکادمی</span>
                <span class="font-medium text-[#8B95A7]">{{
                  cls.academic_year || "-"
                }}</span>
              </div>
            </template>

            <template #actions>
              <button @click="store.openEditModal(cls)"
                class="p-2 rounded-full border border-[#8DB58A] text-[#5E8E5B] text-sm font-semibold bg-[#EAF5E7] hover:bg-[#E1F0DD] transition-colors flex items-center justify-center gap-1.5">
                <EditIcon />
                ویرایش
              </button>
              <button @click="store.deleteClass(cls.id)"
                class="p-2 rounded-full border border-[#F06D6D] text-[#F04438] text-sm font-semibold bg-white hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5">
                <TrashTcon /> حذف
              </button>
            </template>
          </BaseEntityCard>
        </div>
      </div>
    </div>

    <ClassFormModal v-model="store.isModalOpen" :mode="store.modalMode" :initial-data="store.editingClass"
      :grades="store.grades" :grades-loading="store.gradesLoading" :submitting="store.submitting"
      @submit="onSubmitModal" />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useManagerClassesStore } from "@/stores/manager/classes";
import ClassFormModal from "@/components/manager/classes/ClassFormModal.vue";
import BaseEntityCard from "@/components/common/BaseEntityCard.vue";

// آیکن‌های SVG به‌عنوان کامپوننت (vite-svg-loader)
import FilterIcon from "@/assets/icons/filter.svg?component";
import TrashTcon from "@/assets/icons/trash.svg?component";
import EditIcon from "@/assets/icons/edit.svg?component";
import AddIcon from "@/assets/icons/add.svg?component";

// آیکن‌های static (در img استفاده می‌شوند)
import trashIcon from "@/assets/icons/trash.svg";
import editIcon from "@/assets/icons/edit.svg";
import { toast } from "vue3-toastify";
import { useRoute } from "vue-router";
const route = useRoute();
const store = useManagerClassesStore();
const fallbackImage = "/static_images/images/class-base.webp";
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/class-base.webp";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

function onImgError(e) {
  if (e?.target?.src?.includes(fallbackImage)) return;
  e.target.src = fallbackImage;
}

onMounted(async () => {
  if (route.query.modal) {
    onOpenCreate()
  }
  await store.fetchGrades();
  await store.fetchClasses();
});

function onOpenCreate() {
  if (!store.grades.length) store.fetchGrades();
  store.openCreateModal(store.selectedYear);
}

async function onSubmitModal(payload) {
  try {
    if (store.modalMode === "create") await store.addClass(payload);
    else await store.updateClass(payload.id, payload);
  } catch (err) {
    if (err.response.data?.message) {
      toast.error(err.response.data.message)
    }
  }
}
</script>
