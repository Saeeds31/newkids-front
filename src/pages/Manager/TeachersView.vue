<!-- src/pages/Manager/TeachersView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header with filters -->
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]"
    >
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span class="text-[clamp(20px,2.2vw,28px)] font-extrabold text-gray-900 leading-none">مربیان</span>

        <!-- جستجو -->
        <div class="relative">
          <input
            v-model="store.searchQuery"
            type="text"
            class="h-[clamp(40px,5vh,46px)] min-w-[clamp(150px,20vw,250px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40 placeholder:text-gray-400"
            placeholder="جستجوی مربی..."
            @keyup.enter="store.applyFilters()"
          />
          <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <!-- فیلتر وضعیت -->
        <div class="relative">
          <select
            v-model="store.filterActive"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(100px,15vw,140px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40"
          >
            <option :value="null">همه</option>
            <option :value="true">فعال</option>
            <option :value="false">غیرفعال</option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <button
          type="button"
          @click="store.applyFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2"
        >
          اعمال فیلتر
          <FilterIcon class="shrink-0" />
        </button>

        <button
          v-if="store.searchQuery || store.filterActive !== null"
          type="button"
          @click="store.resetFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(10px,1.5vw,18px)] rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition-colors inline-flex items-center gap-1"
        >
          <XIcon class="w-4 h-4" />
          پاک کردن
        </button>
      </div>

      <button
        @click="onOpenCreate"
        class="order-2 h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-900 font-bold inline-flex justify-center items-center gap-2 transition-colors"
      >
        <AddIcon class="shrink-0" />
        افزودن مربی جدید
      </button>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-gray-500">تعداد کل مربیان</p>
          <p class="text-2xl font-bold text-gray-900">{{ store.totalTeachers }}</p>
        </div>
        <UsersIcon class="w-10 h-10 text-blue-500 bg-blue-50 p-2 rounded-xl" />
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-gray-500">مربیان فعال</p>
          <p class="text-2xl font-bold text-green-600">{{ store.activeTeachersCount }}</p>
        </div>
        <CheckCircleIcon class="w-10 h-10 text-green-500 bg-green-50 p-2 rounded-xl" />
      </div>

      <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
        <div>
          <p class="text-sm text-gray-500">مربیان غیرفعال</p>
          <p class="text-2xl font-bold text-red-600">{{ store.inactiveTeachersCount }}</p>
        </div>
        <XCircleIcon class="w-10 h-10 text-red-500 bg-red-50 p-2 rounded-xl" />
      </div>
    </div>

    <!-- Teachers Grid -->
    <div class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]">
        <h3 class="text-sm md:text-base leading-none font-extrabold text-[#111827]">
          لیست مربیان
        </h3>
        <div class="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#111827]">
          <span>تعداد مربیان :</span>
          <span class="font-extrabold">{{ store.filteredTeachers.length }}</span>
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div v-if="store.loading" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          در حال دریافت اطلاعات...
        </div>
        <div v-else-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm">
          {{ store.error }}
        </div>
        <div v-else-if="store.filteredTeachers.length === 0" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          هنوز مربی ثبت نشده است.
        </div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[clamp(10px,1.5vw,22px)]">
          <BaseEntityCard
            v-for="teacher in store.filteredTeachers"
            :key="teacher.id"
            :title="teacher.full_name"
            :image="resolveImageUrl(teacher.avatar_url || teacher.avatar)"
            :badge-text="teacher.is_active ? 'فعال' : 'غیرفعال'"
            :badge-class="teacher.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'"
            @imageError="onImgError"
          >
            <template #meta>
              <div class="space-y-2 text-sm text-[#9AA3B2]">
                <div class="flex items-center justify-between">
                  <span class="font-medium">موبایل</span>
                  <span class="font-medium text-[#8B95A7]">{{ teacher.mobile || '-' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">تحصیلات</span>
                  <span class="font-medium text-[#8B95A7]">{{ teacher.education || '-' }}</span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="font-medium">رشته</span>
                  <span class="font-medium text-[#8B95A7]">{{ teacher.education_field || '-' }}</span>
                </div>
                <div v-if="teacher.expertises?.length" class="flex items-center justify-between flex-wrap gap-1">
                  <span class="font-medium">تخصص‌ها</span>
                  <span class="font-medium text-[#8B95A7] text-xs">
                    {{ teacher.expertises.map(e => e.name).join('، ') }}
                  </span>
                </div>
              </div>
            </template>

            <template #actions>
              <button
                @click="store.openEditModal(teacher)"
                class="p-2 rounded-full border border-[#8DB58A] text-[#5E8E5B] text-sm font-semibold bg-[#EAF5E7] hover:bg-[#E1F0DD] transition-colors flex items-center justify-center gap-1.5"
              >
                <EditIcon />
                ویرایش
              </button>
              <button
                @click="toggleActive(teacher)"
                class="p-2 rounded-full border text-sm font-semibold transition-colors flex items-center justify-center gap-1.5"
                :class="teacher.is_active
                  ? 'border-[#F06D6D] text-[#F04438] bg-white hover:bg-red-50'
                  : 'border-[#34A853] text-[#34A853] bg-white hover:bg-green-50'
                "
              >
                <PowerIcon class="w-[24px] h-[44px]"/>
                {{ teacher.is_active ? 'غیرفعال' : 'فعال' }}
              </button>
            </template>

            <template #extra-actions>
              <button
                @click="store.deleteTeacher(teacher.id)"
                class="p-2 rounded-full border border-[#F06D6D] text-[#F04438] text-sm font-semibold bg-white hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5"
              >
                <TrashIcon />
                حذف
              </button>
            </template>
          </BaseEntityCard>
        </div>
      </div>
    </div>

    <TeacherFormModal
      v-model="store.isModalOpen"
      :mode="store.modalMode"
      :initial-data="store.editingTeacher"
      :submitting="store.submitting"
      @submit="onSubmitModal"
    />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useManagerTeachersStore } from "@/stores/manager/teachers";
import TeacherFormModal from "@/components/manager/teachers/TeacherFormModal.vue";
import BaseEntityCard from "@/components/common/BaseEntityCard.vue";
import { toast } from "vue3-toastify";

// Icons
import FilterIcon from "@/assets/icons/filter.svg?component";
import TrashIcon from "@/assets/icons/trash.svg?component";
import EditIcon from "@/assets/icons/edit.svg?component";
import AddIcon from "@/assets/icons/add.svg?component";
import SearchIcon from "@/assets/icons/search.svg?component";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?component";
import XIcon from "@/assets/icons/trash.svg?component";
import UsersIcon from "@/assets/icons/teacher.svg?component";
import CheckCircleIcon from "@/assets/icons/check-circle.svg?component";
import XCircleIcon from "@/assets/icons/x-circle.svg?component";
import PowerIcon from "@/assets/icons/power.svg?component";
import { useRoute } from "vue-router";

const store = useManagerTeachersStore();
const fallbackImage = "/static_images/images/avatar-placeholder.webp";
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";
const route=useRoute();
function resolveImageUrl(path) {
  if (!path) return fallbackImage;
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

function onImgError(e) {
  if (e?.target?.src?.includes(fallbackImage)) return;
  e.target.src = fallbackImage;
}

onMounted(async () => {
  if(route.query.modal){
    onOpenCreate()
  }
  await store.fetchTeachers();
});

function onOpenCreate() {
  store.openCreateModal();
}

async function toggleActive(teacher) {
  try {
    await store.toggleActive(teacher.id);
    toast.success(`وضعیت مربی ${teacher.full_name} تغییر یافت`);
  } catch (err) {
    toast.error(err.message || "خطا در تغییر وضعیت");
  }
}

async function onSubmitModal(payload) {
  try {
    if (store.modalMode === "create") {
      await store.addTeacher(payload);
      toast.success("مربی با موفقیت ثبت شد");
    } else {
      await store.updateTeacher(payload.id, payload);
      toast.success("مربی با موفقیت ویرایش شد");
    }
  } catch (err) {
    const message = err.response?.data?.message || err.message || "خطا در ذخیره اطلاعات";
    toast.error(message);
  }
}
</script>