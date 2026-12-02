<template>
  <BaseModal v-model="localOpen" content-class="px-[16px] pt-[14px] pb-[16px]" :overflow-visible="true">
    <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
      <h3 class="text-lg font-bold text-gray-900 mb-4 text-center">
        {{ mode === "create" ? "ثبت وظیفه جدید" : "ویرایش وظیفه" }}
      </h3>

      <!-- Tabs -->
      <div class="flex gap-2 mb-4 border-b border-gray-200">
        <button v-for="tab in tabs" :key="tab.key" @click="activeTab = tab.key"
          class="px-4 py-2 text-sm font-medium transition-colors border-b-2" :class="activeTab === tab.key
            ? 'border-brand-400 text-brand-600'
            : 'border-transparent text-gray-500 hover:text-gray-700'">
          {{ tab.label }}
        </button>
      </div>

      <!-- Tab Content -->
      <div class="space-y-[10px]">
        <!-- تب اطلاعات عمومی -->
        <div v-if="activeTab === 'general'">
          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              عنوان وظیفه:
            </label>
            <input v-model.trim="form.title" type="text"
              class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
              placeholder="عنوان وظیفه را وارد کنید" />
          </div>

          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              توضیحات:
            </label>
            <textarea v-model.trim="form.description" rows="3"
              class="w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 py-2 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
              placeholder="توضیحات را وارد کنید" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div class="text-right">
              <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                نوع:
              </label>
              <select v-model="form.type"
                class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option v-for="type in typeOptions" :key="type.value" :value="type.value">
                  {{ type.icon }} {{ type.label }}
                </option>
              </select>
            </div>

            <div class="text-right">
              <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                رنگ:
              </label>
              <div class="flex gap-2 items-center">
                <input v-model="form.color_code" type="color"
                  class="h-[34px] w-[50px] rounded-[6px] border border-gray-300 cursor-pointer" />
                <span class="text-xs text-gray-500">{{ form.color_code }}</span>
              </div>
            </div>
          </div>

          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              برچسب‌ها:
            </label>
            <div class="flex flex-wrap gap-2">
              <span v-for="(label, index) in form.labels" :key="index"
                class="bg-brand-100 text-brand-700 px-2 py-1 rounded-full text-xs flex items-center gap-1">
                {{ label }}
                <button @click="removeLabel(index)" class="text-brand-500 hover:text-brand-700">×</button>
              </span>
              <input v-model="newLabel" type="text"
                class="h-[30px] min-w-[100px] rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
                placeholder="برچسب جدید..." @keyup.enter="addLabel" />
            </div>
          </div>

          <!-- فیلدهای تاریخ برای نوع یکبار -->
          <template v-if="form.type === 'once'">
            <div class="grid grid-cols-2 gap-3">
              <div class="text-right timeBox">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  تاریخ شروع:
                </label>
                <date-picker v-model="form.start_date" format="jYYYY/jMM/jDD" display-format="jYYYY/jMM/jDD"
                  placeholder="انتخاب تاریخ شروع"
                  :input-class="'h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70'"
                  :color="'#f59e0b'" :clearable="true" />
              </div>

              <div class="text-right timeBox1">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  تاریخ پایان:
                </label>
                <date-picker v-model="form.end_date" format="jYYYY/jMM/jDD" display-format="jYYYY/jMM/jDD"
                  placeholder="انتخاب تاریخ پایان"
                  :input-class="'h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70'"
                  :color="'#f59e0b'" :clearable="true" />
              </div>
            </div>
          </template>

          <!-- فیلدهای روتین -->
          <template v-if="form.type === 'routine'">
            <div class="text-right">
              <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                روز هفته:
              </label>
              <select v-model="form.day_of_week"
                class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option :value="null" disabled>انتخاب روز</option>
                <option value="Saturday">شنبه</option>
                <option value="Sunday">یکشنبه</option>
                <option value="Monday">دوشنبه</option>
                <option value="Tuesday">سه‌شنبه</option>
                <option value="Wednesday">چهارشنبه</option>
                <option value="Thursday">پنجشنبه</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="text-right">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  ساعت شروع:
                </label>
                <input v-model="form.start_time" type="time"
                  class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60" />
              </div>

              <div class="text-right">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  ساعت پایان:
                </label>
                <input v-model="form.end_time" type="time"
                  class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60" />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-3">
              <div class="text-right">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  تعداد روز:
                </label>
                <input v-model.number="form.duration_days" type="number" min="1"
                  class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60" />
              </div>

              <div class="text-right timeBox1">
                <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                  تاریخ انقضا:
                </label>

                <date-picker v-model="form.routine_expire_at" format="jYYYY/jMM/jDD" display-format="jYYYY/jMM/jDD"
                  placeholder="انتخاب تاریخ انقضاء"
                  :input-class="'h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70'"
                  :color="'#f59e0b'" :clearable="true" />
              </div>
            </div>
          </template>
        </div>

        <!-- تب انتسابات -->
        <div v-if="activeTab === 'assignments'">
          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              انتساب به کلاس‌ها و معلمان:
            </label>

            <div v-for="(assignment, index) in form.assignments" :key="index"
              class="flex items-center gap-2 mb-2 p-2 bg-gray-50 rounded-lg">
              <select v-model="assignment.class_id"
                class="flex-1 h-[34px] rounded-[6px] border border-transparent bg-white px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option :value="null" disabled>انتخاب کلاس</option>
                <option v-for="cls in formData.classes" :key="cls.id" :value="cls.id">
                  {{ cls.name }}
                </option>
              </select>

              <select v-model="assignment.teacher_id"
                class="flex-1 h-[34px] rounded-[6px] border border-transparent bg-white px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option :value="null" disabled>انتخاب معلم</option>
                <option v-for="teacher in formData.teachers" :key="teacher.id" :value="teacher.id">
                  {{ teacher.name }}
                </option>
              </select>

              <button @click="removeAssignment(index)" class="text-red-500 hover:text-red-700 p-1">
                ×
              </button>
            </div>

            <button @click="addAssignment" class="text-brand-500 hover:text-brand-700 text-sm font-medium">
              + افزودن انتساب جدید
            </button>
          </div>
        </div>

        <!-- تب معیارهای ارزیابی -->
        <div v-if="activeTab === 'criteria'">
          <div class="text-right">
            <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
              معیارهای ارزیابی:
            </label>

            <div v-for="(criterion, index) in form.evaluation_criteria" :key="index"
              class="flex items-center gap-2 mb-2 p-2 bg-gray-50 rounded-lg">
              <select v-model="criterion.criterion_type"
                class="h-[34px] rounded-[6px] border border-transparent bg-white px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option value="trait">ویژگی</option>
                <option value="skill">مهارت</option>
              </select>

              <select v-model="criterion.criterion_id"
                class="flex-1 h-[34px] rounded-[6px] border border-transparent bg-white px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60">
                <option :value="null" disabled>انتخاب معیار</option>
                <option v-for="item in getCriteriaByType(criterion.criterion_type)" :key="item.id" :value="item.id">
                  {{ item.icon }} {{ item.name }}
                </option>
              </select>

              <input v-model.number="criterion.max_score" type="number" min="1" max="10"
                class="w-[60px] h-[34px] rounded-[6px] border border-transparent bg-white px-2 text-center text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60"
                placeholder="نمره" />

              <button @click="removeCriterion(index)" class="text-red-500 hover:text-red-700 p-1">
                ×
              </button>
            </div>

            <button @click="addCriterion" class="text-brand-500 hover:text-brand-700 text-sm font-medium">
              + افزودن معیار جدید
            </button>
          </div>
        </div>
      </div>

      <div class="mt-[12px] border-t border-[#D7D7D7] pt-[14px] flex justify-end gap-3">
        <button @click="localOpen = false"
          class="h-[32px] px-5 rounded-full text-[12px] font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition">
          انصراف
        </button>
        <button :disabled="!isValid || submitting" @click="submitForm"
          class="h-[32px] min-w-[86px] rounded-full px-5 text-[12px] font-bold transition" :class="isValid && !submitting
            ? 'bg-[#FFC83D] text-[#3A3120] shadow-[0_6px_16px_rgba(255,200,61,0.35)] hover:bg-[#F5BE2E]'
            : 'bg-[#E5E7EB] text-[#A3A3A3]'
            ">
          {{ submitting ? "در حال ذخیره..." : "ذخیره" }}
        </button>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed, reactive, ref, watch } from "vue";
import BaseModal from "@/components/common/BaseModal.vue";
import { useManagerTasksStore } from "@/stores/manager/tasks";
import DatePicker from "@/components/ui/DatePicker.vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  mode: { type: String, default: "create" },
  initialData: { type: Object, default: null },
  submitting: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "submit"]);

const store = useManagerTasksStore();
const localOpen = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const activeTab = ref('general');
const newLabel = ref('');

const tabs = [
  { key: 'general', label: 'اطلاعات عمومی' },
  { key: 'assignments', label: 'انتسابات' },
  { key: 'criteria', label: 'معیارهای ارزیابی' }
];

const form = reactive({
  id: null,
  title: '',
  labels: [],
  color_code: '#FF5733',
  description: '',
  type: 'once',
  status: 'todo',
  start_date: null,
  end_date: null,
  assignments: [],
  evaluation_criteria: [],
  day_of_week: null,
  start_time: null,
  end_time: null,
  duration_days: 1,
  routine_expire_at: null
});

const formData = computed(() => store.formData);
const typeOptions = computed(() => store.typeOptions);

watch(
  () => [props.modelValue, props.initialData, props.mode],
  ([open]) => {
    if (!open) return;
    console.log("props.initialData", props.initialData);

    if (props.mode === "edit" && props.initialData) {
      Object.assign(form, {
        id: props.initialData.id ?? null,
        title: props.initialData.title ?? '',
        labels: Array.isArray(props.initialData.labels)
          ? props.initialData.labels
          : (props.initialData.labels?.split(',') || []),
        color_code: props.initialData.color_code || '#FF5733',
        description: props.initialData.description ?? '',
        type: props.initialData.type || 'once',
        status: props.initialData.status || 'todo',
        start_date: props.initialData.start_date ? props.initialData.start_date.slice(0, props.initialData.start_date.indexOf("T")) : null,
        end_date: props.initialData.end_date ? props.initialData.end_date.slice(0, props.initialData.end_date.indexOf("T")) : null,
        assignments: props.initialData.task_assignments?.map(a => ({
          class_id: a.class_id,
          teacher_id: a.teacher_id
        })) || [],
        evaluation_criteria: props.initialData.evaluation_criteria?.map(c => ({
          criterion_type: c.criterion_type || 'trait',
          criterion_id: c.criterion_id,
          max_score: c.max_score || 1,
          weight: c.weight || 1
        })) || [],
        day_of_week: props.initialData.routine_schedule?.day_of_week || null,
        start_time: props.initialData.routine_schedule && props.initialData.routine_schedule.start_time ? props.initialData.routine_schedule.start_time.slice(0, 5) : null,
        end_time: props.initialData.routine_schedule && props.initialData.routine_schedule.end_time ? props.initialData.routine_schedule.end_time.slice(0, 5) : null,
        duration_days: props.initialData.routine_schedule?.duration_days || 1,
        routine_expire_at: props.initialData.routine_schedule && props.initialData.routine_schedule.routine_expire_at ? props.initialData.routine_schedule.routine_expire_at.slice(0, props.initialData.routine_schedule.routine_expire_at.indexOf("T")) : null,

      });
    } else {
      form.id = null;
      form.title = '';
      form.labels = [];
      form.color_code = store.getColorFromPalette() || '#FF5733';
      form.description = '';
      form.type = 'once';
      form.status = 'todo';
      form.start_date = null;
      form.end_date = null;
      form.assignments = [];
      form.evaluation_criteria = [];
      form.day_of_week = null;
      form.start_time = null;
      form.end_time = null;
      form.duration_days = 1;
      form.routine_expire_at = null;
    }
    activeTab.value = 'general';
    newLabel.value = '';
  },
  { immediate: true }
);

const isValid = computed(() => {
  const baseValid = form.title?.trim().length >= 3;

  if (form.type === 'once') {
    return baseValid && form.start_date && form.end_date;
  }

  if (form.type === 'routine') {
    return baseValid &&
      form.day_of_week &&
      form.start_time &&
      form.end_time &&
      form.routine_expire_at;
  }

  return baseValid;
});

function getCriteriaByType(type) {
  if (type === 'trait') return formData.value.traits || [];
  return formData.value.skills || [];
}

function addLabel() {
  if (newLabel.value.trim()) {
    form.labels.push(newLabel.value.trim());
    newLabel.value = '';
  }
}

function removeLabel(index) {
  form.labels.splice(index, 1);
}

function addAssignment() {
  form.assignments.push({ class_id: null, teacher_id: null });
}

function removeAssignment(index) {
  form.assignments.splice(index, 1);
}

function addCriterion() {
  form.evaluation_criteria.push({
    criterion_type: 'trait',
    criterion_id: null,
    max_score: 1,
    weight: 1
  });
}

function removeCriterion(index) {
  form.evaluation_criteria.splice(index, 1);
}

function submitForm() {
  const payload = {
    id: form.id ?? null,
    title: form.title.trim(),
    labels: form.labels,
    color_code: form.color_code,
    description: form.description || null,
    type: form.type,
    status: form.status,
    assignments: form.assignments.filter(a => a.class_id && a.teacher_id),
    evaluation_criteria: form.evaluation_criteria.filter(c => c.criterion_id)
  };

  if (form.type === 'once') {
    payload.start_date = form.start_date;
    payload.end_date = form.end_date;
  } else {
    payload.day_of_week = form.day_of_week;
    payload.start_time = form.start_time;
    payload.end_time = form.end_time;
    payload.duration_days = form.duration_days;
    payload.routine_expire_at = form.routine_expire_at;
  }

  emit("submit", payload);
}
</script>
<style>
.timeBox div#date-picker-main {
  top: -400px;
}

.timeBox1 div#date-picker-main {
  top: -400px;
  left: 0;
}
</style>