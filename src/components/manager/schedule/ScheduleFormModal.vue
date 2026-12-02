<!-- src/components/manager/schedule/ScheduleFormModal.vue -->
<template>
  <BaseModal
    v-model="localOpen"
    content-class="px-[16px] pt-[14px] pb-[16px]"
    :overflow-visible="true"
  >
    <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
      <h3 class="text-lg font-bold text-gray-900 mb-4 text-center">
        {{ mode === "create" ? "ثبت زمان‌بندی جدید" : "ویرایش زمان‌بندی" }}
      </h3>

      <div class="space-y-[10px]">
        <!-- انتخاب کلاس -->
        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            کلاس:
          </label>
          <select
            v-model="form.class_id"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
          >
            <option :value="null" disabled>انتخاب کلاس</option>
            <option v-for="cls in formData.classes" :key="cls.id" :value="cls.id">
              {{ cls.name }}
            </option>
          </select>
        </div>

        <!-- انتخاب معلم -->
        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            معلم:
          </label>
          <select
            v-model="form.teacher_id"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
          >
            <option :value="null" disabled>انتخاب معلم</option>
            <option v-for="teacher in formData.teachers" :key="teacher.id" :value="teacher.id">
              {{ teacher.name }}
            </option>
          </select>
        </div>

        <!-- انتخاب درس -->
        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            درس:
          </label>
          <select
            v-model="form.subject_id"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
          >
            <option :value="null" disabled>انتخاب درس</option>
            <option v-for="subject in formData.subjects" :key="subject.id" :value="subject.id">
              {{ subject.name }}
            </option>
          </select>
        </div>

        <!-- روز هفته -->
        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            روز هفته:
          </label>
          <select
            v-model="form.day_of_week"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
          >
            <option v-for="day in daysOfWeek" :key="day.value" :value="day.value">
              {{ day.label }}
            </option>
          </select>
        </div>

        <!-- ساعت شروع و پایان -->
        <div class="grid grid-cols-2 gap-3">
          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              ساعت شروع:
            </label>
            <input
              v-model="form.start_time"
              type="time"
              class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
            />
          </div>

          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              ساعت پایان:
            </label>
            <input
              v-model="form.end_time"
              type="time"
              class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
            />
          </div>
        </div>

        <!-- نمایش زمان‌های آزاد -->
        <div v-if="form.class_id && form.day_of_week" class="mt-2">
          <button
            type="button"
            @click="loadFreeTimes"
            class="text-xs text-brand-400 hover:text-brand-500 font-medium"
          >
            مشاهده زمان‌های آزاد این کلاس
          </button>
          <div v-if="freeTimes.length" class="mt-2 flex flex-wrap gap-1">
            <span
              v-for="(time, index) in freeTimes"
              :key="index"
              class="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full"
            >
              {{ time.start }} - {{ time.end }}
            </span>
          </div>
        </div>
      </div>

      <div class="mt-[12px] border-t border-[#D7D7D7] pt-[14px] flex justify-end gap-3">
        <button
          @click="localOpen = false"
          class="h-[32px] px-5 rounded-full text-[12px] font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition"
        >
          انصراف
        </button>
        <button
          :disabled="!isValid || submitting"
          @click="submitForm"
          class="h-[32px] min-w-[86px] rounded-full px-5 text-[12px] font-bold transition"
          :class="
            isValid && !submitting
              ? 'bg-[#FFC83D] text-[#3A3120] shadow-[0_6px_16px_rgba(255,200,61,0.35)] hover:bg-[#F5BE2E]'
              : 'bg-[#E5E7EB] text-[#A3A3A3]'
          "
        >
          {{ submitting ? "در حال ذخیره..." : "ذخیره" }}
        </button>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import BaseModal from "@/components/common/BaseModal.vue";
import { useManagerClassScheduleStore } from "@/stores/manager/class-schedule";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  mode: { type: String, default: "create" },
  initialData: { type: Object, default: null },
  submitting: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "submit"]);

const store = useManagerClassScheduleStore();
const localOpen = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const form = reactive({
  id: null,
  class_id: null,
  teacher_id: null,
  subject_id: null,
  day_of_week: "Saturday",
  start_time: "08:00",
  end_time: "09:30",
});

const freeTimes = ref([]);
const loadingFreeTimes = ref(false);

const formData = computed(() => store.formData);
const daysOfWeek = computed(() => store.daysOfWeek);

watch(
  () => [props.modelValue, props.initialData, props.mode],
  ([open]) => {
    if (!open) return;

    if (props.mode === "edit" && props.initialData) {
      form.id = props.initialData.id ?? null;
      form.class_id = props.initialData.class_id ?? null;
      form.teacher_id = props.initialData.teacher_id ?? null;
      form.subject_id = props.initialData.subject_id ?? null;
      form.day_of_week = props.initialData.day_of_week ?? "Saturday";
      form.start_time = props.initialData.start_time ?? "08:00";
      form.end_time = props.initialData.end_time ?? "09:30";
    } else {
      form.id = null;
      form.class_id = props.initialData?.class_id || null;
      form.teacher_id = null;
      form.subject_id = null;
      form.day_of_week = props.initialData?.day_of_week || "Saturday";
      form.start_time = "08:00";
      form.end_time = "09:30";
    }
    freeTimes.value = [];
  },
  { immediate: true }
);

const isValid = computed(() => {
  return (
    form.class_id &&
    form.teacher_id &&
    form.subject_id &&
    form.day_of_week &&
    form.start_time &&
    form.end_time &&
    form.start_time < form.end_time
  );
});

async function loadFreeTimes() {
  if (!form.class_id || !form.day_of_week) return;
  
  loadingFreeTimes.value = true;
  freeTimes.value = await store.fetchFreeTimes(form.class_id, form.day_of_week);
  loadingFreeTimes.value = false;
}

function submitForm() {
  const payload = {
    id: form.id ?? null,
    class_id: form.class_id,
    teacher_id: form.teacher_id,
    subject_id: form.subject_id,
    day_of_week: form.day_of_week,
    start_time: form.start_time,
    end_time: form.end_time,
  };

  emit("submit", payload);
}
</script>