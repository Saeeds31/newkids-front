<!-- src/components/manager/classes/ClassFormModal.vue -->
<template>
  <BaseModal
    v-model="localOpen"
    content-class="px-[16px] pt-[14px] pb-[16px]"
    :overflow-visible="true"
  >
    <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
      <label
        class="relative mb-[14px] block h-[152px] cursor-pointer overflow-hidden rounded-[14px] border border-dashed border-[#D9D9D9] bg-[#F4F4F4]"
      >
        <input
          type="file"
          class="hidden"
          accept="image/*"
          @change="onFileChange"
        />

        <img
          v-if="previewUrl"
          :src="previewUrl"
          class="h-full w-full object-cover"
        />

        <div
          v-else
          class="flex h-full w-full flex-col items-center justify-center px-4 text-center"
        >
          <UploadIcon class="mb-2 opacity-45" />

          <p class="text-[11px] leading-4 text-[#6B7280]">
            Drag&Drop or click to upload
          </p>
          <p class="mt-1 text-[10px] leading-4 text-[#9CA3AF]">
            (JPEG,PNG,Max:255kb)
          </p>
        </div>

        <span
          class="absolute bottom-[-8px] right-[12px] flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FFC83D] text-[#2B2B2B] shadow-[0_6px_16px_rgba(255,200,61,0.35)]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-[18px] w-[18px]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M4 16l4.5-4.5a2 2 0 012.828 0L16 16"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M14 14l1.5-1.5a2 2 0 012.828 0L20 14"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.5 8.5h.01"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </span>
      </label>

      <div class="space-y-[10px]">
        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            اسم کلاس:
          </label>
          <input
            v-model.trim="form.name"
            type="text"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
            placeholder="کلاس را وارد کنید"
          />
        </div>

        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            پایه:
          </label>
          <select
            v-model="form.grade_id"
            :disabled="gradesLoading || !grades.length"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition focus:border-[#F4C542]/60 disabled:text-[#9CA3AF]"
          >
            <option :value="null" disabled>
              {{ gradesLoading ? "در حال دریافت پایه‌ها..." : "انتخاب پایه" }}
            </option>
            <option v-for="g in grades" :key="g.id" :value="Number(g.id)">
              {{ g.name }} ({{ g.level }})
            </option>
          </select>
        </div>

        <div class="text-right">
          <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
            سال آکادمی:
          </label>
          <input
            v-model.trim="form.academic_year"
            type="text"
            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
            placeholder="1405"
          />
        </div>
      </div>

      <div class="mt-[12px] border-t border-[#D7D7D7] pt-[14px]">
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
import UploadIcon from "@/assets/icons/document-upload.svg";

const uploadIconModules = import.meta.glob("@/assets/icons/document-upload.*", {
  eager: true,
  import: "default",
});

const uploadIcon = Object.values(uploadIconModules)[0] || "";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  mode: { type: String, default: "create" },
  initialData: { type: Object, default: null },
  grades: { type: Array, default: () => [] },
  gradesLoading: { type: Boolean, default: false },
  submitting: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "submit"]);

const localOpen = computed({
  get: () => props.modelValue,
  set: (v) => emit("update:modelValue", v),
});

const form = reactive({
  id: null,
  name: "",
  image: null,
  grade_id: null,
  academic_year: "",
});

const previewUrl = ref("");

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return IMAGE_BASE + String(path).replace(/^\/+/, "");
}

const toEnglishDigits = (v) =>
  String(v ?? "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

watch(
  () => [props.modelValue, props.initialData, props.mode],
  ([open]) => {
    if (!open) return;

    if (props.mode === "edit" && props.initialData) {
      form.id = props.initialData.id ?? null;
      form.name = props.initialData.name ?? "";
      form.image = null;
      form.grade_id =
        props.initialData.grade_id !== undefined &&
        props.initialData.grade_id !== null
          ? Number(props.initialData.grade_id)
          : null;
      form.academic_year = String(props.initialData.academic_year ?? "");

      previewUrl.value = resolveImageUrl(
        props.initialData.image_url ||
          props.initialData.image ||
          props.initialData.image_path ||
          "",
      );
    } else {
      form.id = null;
      form.name = "";
      form.image = null;
      form.grade_id = null;
      form.academic_year = "1405";
      previewUrl.value = "";
    }
  },
  { immediate: true },
);

const isValid = computed(() => {
  const ay = toEnglishDigits(String(form.academic_year || "").trim());
  const validAcademicYear =
    /^\d{4}$/.test(ay) || /^\d{4}\s*-\s*\d{4}$/.test(ay);

  return (
    String(form.name || "").trim().length > 0 &&
    Number.isFinite(Number(form.grade_id)) &&
    Number(form.grade_id) > 0 &&
    validAcademicYear
  );
});

function onFileChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  form.image = file;

  const reader = new FileReader();
  reader.onload = () => {
    previewUrl.value = String(reader.result || "");
  };
  reader.readAsDataURL(file);
}

function submitForm() {
  emit("submit", {
    id: form.id ?? null,
    name: String(form.name ?? "").trim(),
    grade_id: Number(form.grade_id),
    academic_year: toEnglishDigits(String(form.academic_year ?? "").trim()),
    image: form.image ?? null,
  });
}
</script>
