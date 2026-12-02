<!-- src/pages/Manager/ClassScheduleView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header with filters -->
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]">
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span class="text-[clamp(20px,2.2vw,28px)] font-extrabold text-gray-900 leading-none">
          زمان‌بندی کلاس‌ها
        </span>

        <!-- فیلتر کلاس -->
        <div class="relative">
          <select v-model="store.selectedClass"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(120px,15vw,180px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40">
            <option :value="null">همه کلاس‌ها</option>
            <option v-for="cls in store.formData.classes" :key="cls.id" :value="cls.id">
              {{ cls.name }}
            </option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <!-- فیلتر روز -->
        <div class="relative">
          <select v-model="store.selectedDay"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(100px,12vw,150px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40">
            <option :value="null">همه روزها</option>
            <option v-for="day in store.daysOfWeek" :key="day.value" :value="day.value">
              {{ day.label }}
            </option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <button type="button" @click="store.applyFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2">
          اعمال فیلتر
          <FilterIcon class="shrink-0" />
        </button>

        <button v-if="store.selectedClass || store.selectedDay" type="button" @click="store.resetFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(10px,1.5vw,18px)] rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition-colors inline-flex items-center gap-1">
          <XIcon class="w-4 h-4" />
          پاک کردن
        </button>
      </div>

      <button @click="onOpenCreate"
        class="order-2 h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-900 font-bold inline-flex justify-center items-center gap-2 transition-colors">
        <AddIcon class="shrink-0" />
        افزودن زمان‌بندی جدید
      </button>
    </div>

    <!-- Schedule Grid by Day -->
    <div class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]">
        <h3 class="text-sm md:text-base leading-none font-extrabold text-[#111827]">
          جدول زمان‌بندی
        </h3>
        <div class="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#111827]">
          <span>تعداد جلسات :</span>
          <span class="font-extrabold">{{ store.filteredSchedules.length }}</span>
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div v-if="store.loading" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          در حال دریافت اطلاعات...
        </div>
        <div v-else-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm">
          {{ store.error }}
        </div>
        <div v-else-if="store.filteredSchedules.length === 0"
          class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          هیچ زمان‌بندی ثبت نشده است.
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <div v-for="(schedules, day) in store.schedulesGroupedByDay" :key="day" class="bg-gray-50 rounded-xl p-4">
            <h4 class="font-bold text-gray-800 text-center mb-3 border-b border-gray-200 pb-2">
              {{ getDayLabel(day) }}
              <span class="text-sm font-normal text-gray-400">({{ schedules.length }})</span>
            </h4>

            <div class="space-y-2">
              <div v-for="schedule in schedules" :key="schedule.id"
                class="bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition-all border-r-4 border-brand-300">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <p class="font-bold text-sm text-gray-800">{{ schedule.subject?.name || 'بدون درس' }}</p>
                    <p class="text-xs text-gray-500">{{ schedule.class?.name || 'بدون کلاس' }}</p>
                    <p class="text-xs text-brand-500 font-medium mt-1">
                      {{ schedule.start_time?.substring(0, 5) }} - {{ schedule.end_time?.substring(0, 5) }}
                    </p>
                    <p class="text-xs text-gray-400 mt-0.5">معلم: {{ schedule.teacher ? schedule.teacher.first_name + " "
                      + schedule.teacher.last_name : '-' }}</p>
                  </div>

                  <div class="flex flex-col gap-1">
                    <button @click="store.openEditModal(schedule)"
                      class="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition-colors" title="ویرایش">
                      <EditIcon class="w-4 h-4" />
                    </button>
                    <button @click="store.deleteSchedule(schedule.id)"
                      class="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="حذف">
                      <TrashIcon class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ScheduleFormModal v-model="store.isModalOpen" :mode="store.modalMode" :initial-data="store.editingSchedule"
      :submitting="store.submitting" @submit="onSubmitModal" />
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useManagerClassScheduleStore } from "@/stores/manager/class-schedule";
import ScheduleFormModal from "@/components/manager/schedule/ScheduleFormModal.vue";
import { toast } from "vue3-toastify";

// Icons
import FilterIcon from "@/assets/icons/filter.svg?component";
import TrashIcon from "@/assets/icons/trash.svg?component";
import EditIcon from "@/assets/icons/edit.svg?component";
import AddIcon from "@/assets/icons/add.svg?component";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?component";
import XIcon from "@/assets/icons/x-circle.svg?component";

const store = useManagerClassScheduleStore();

onMounted(async () => {
  await store.fetchFormData();
  await store.fetchSchedules();
});

function getDayLabel(dayValue) {
  const day = store.daysOfWeek.find(d => d.value === dayValue);
  return day ? day.label : dayValue;
}

function onOpenCreate() {
  store.openCreateModal();
}

async function onSubmitModal(payload) {
  try {
    if (store.modalMode === "create") {
      await store.addSchedule(payload);
    } else {
      await store.updateSchedule(payload.id, payload);
    }
  } catch (err) {
    // Error already handled in store
  }
}
</script>