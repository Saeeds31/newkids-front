<!-- src/pages/Manager/LessonsView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- ========== بخش بالایی (فیلتر + افزودن) ========== -->
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]"
    >
      <!-- بخش فیلتر -->
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span
          class="text-[clamp(20px,2.2vw,22px)] font-extrabold text-gray-800 leading-none"
        >
          فیلتر:
        </span>

        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="نام درس را بنویسید..."
            class="h-[clamp(40px,5vh,46px)] min-w-[clamp(160px,18vw,240px)] rounded-full border border-gray-300 bg-white pr-11 pl-4 text-sm font-bold text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40 placeholder:text-gray-400"
          />
          <span
            class="pointer-events-none absolute inset-y-0 right-4 flex items-center text-gray-400"
          >
            <SearchIcon class="w-5 h-5" />
          </span>
        </div>

        <button
          type="button"
          @click="applyFilter"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2"
        >
          اعمال فیلتر
          <FilterIcon class="shrink-0 w-5 h-5 font-bold" />
        </button>
      </div>

      <!-- دکمه افزودن -->
      <button
        @click="onOpenCreate"
        class="order-2 h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-900 font-bold inline-flex justify-center items-center gap-2 transition-colors"
      >
        <AddIcon class="shrink-0 w-5 h-5" />
        افزودن درس جدید
      </button>
    </div>

    <!-- ========== لیست دروس ========== -->
    <div
      class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden"
    >
      <div
        class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]"
      >
        <h3
          class="text-sm md:text-base leading-none font-extrabold text-[#111827]"
        >
          لیست دروس
        </h3>
        <div class="text-sm md:text-base font-extrabold text-[#111827]">
          تعداد دروس : {{ filteredLessons.length }}
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div
          v-if="store.loading"
          class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500"
        >
          در حال دریافت اطلاعات...
        </div>
        <div
          v-else-if="store.error"
          class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm"
        >
          {{ store.error }}
        </div>
        <div
          v-else-if="filteredLessons.length === 0"
          class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500"
        >
          <span v-if="activeFilter"
            >درسی با نام «{{ activeFilter }}» یافت نشد</span
          >
          <span v-else>هنوز درسی ثبت نشده است</span>
        </div>

        <div
          v-else
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[clamp(10px,1.5vw,20px)]"
        >
          <BaseEntityCard
            v-for="lesson in filteredLessons"
            :key="lesson.id"
            :title="lesson.name"
            :image="resolveImageUrl(lesson.image || lesson.image_url)"
            image-height-class="h-[clamp(150px,24vh,210px)]"
            @imageError="onImgError"
          >
            <template #actions>
              <button
                @click="store.openEditModal(lesson)"
                class="p-2 rounded-full border border-[#8DB58A] text-[#5E8E5B] text-sm font-semibold bg-[#EAF5E7] hover:bg-[#E1F0DD] transition-colors flex items-center justify-center gap-1.5"
              >
                <EditIcon />
                ویرایش
              </button>
              <button
                @click="onDeleteLesson(lesson)"
                class="p-2 rounded-full border border-[#F06D6D] text-[#F04438] text-sm font-semibold bg-white hover:bg-red-50 transition-colors flex items-center justify-center gap-1.5"
              >
                <TrashTcon />
                حذف
              </button>
            </template>
          </BaseEntityCard>
        </div>
      </div>
    </div>

    <LessonModal
      :show="store.showCreateModal || store.showEditModal"
      :mode="store.showEditModal ? 'edit' : 'create'"
      :lesson="store.editingLesson"
      :year="store.selectedYear"
      @close="store.closeModal()"
      @saved="store.closeModal()"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { toast } from "vue3-toastify";
import { useManagerLessonsStore } from "@/stores/manager/lessons";
import LessonModal from "@/components/Manager/lesson/LessonModal.vue";
import BaseEntityCard from "@/components/common/BaseEntityCard.vue";
import AddIcon from "@/assets/icons/add.svg?component";
import FilterIcon from "@/assets/icons/filter.svg?component";
import TrashTcon from "@/assets/icons/trash.svg?component";
import EditIcon from "@/assets/icons/edit.svg?component";
import SearchIcon from "@/assets/icons/search.svg?component";

const store = useManagerLessonsStore();
const fallbackImage = "/static_images/images/lesson-fallback.jpg";
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

// ---------- جستجو ----------
const searchQuery = ref("");
const activeFilter = ref(""); // فیلتری که با دکمه «اعمال فیلتر» ثبت شده

// فیلتر زنده بر اساس تایپ کاربر (یا فیلتر ثبت‌شده با دکمه)
const filteredLessons = computed(() => {
  const q = searchQuery.value.trim() || activeFilter.value;
  if (!q) return store.lessons;
  return store.lessons.filter((lesson) =>
    lesson.name.toLowerCase().includes(q.toLowerCase()),
  );
});

// کلیک روی دکمه «اعمال فیلتر»
function applyFilter() {
  activeFilter.value = searchQuery.value.trim();
}

// ---------- توابع ----------
function resolveImageUrl(path) {
  if (!path) return fallbackImage;
  if (/^https?:\/\//i.test(path)) return path;
  return IMAGE_BASE + String(path).replace(/^\/+/, "");
}

function onImgError(e) {
  if (!e?.target) return;
  if (e.target.src.includes(fallbackImage)) return;
  e.target.src = fallbackImage;
}

onMounted(async () => {
  await store.fetchLessons();
});

function onOpenCreate() {
  store.openCreateModal();
}

async function onDeleteLesson(lesson) {
  const ok = window.confirm(
    `آیا از حذف «${lesson?.name || "این درس"}» مطمئن هستید؟`,
  );
  if (!ok) return;
  try {
    await store.deleteLesson(lesson.id);
    toast.success("درس با موفقیت حذف شد");
  } catch (_) {
    toast.error(store.error || "حذف درس انجام نشد");
  }
}
</script>
