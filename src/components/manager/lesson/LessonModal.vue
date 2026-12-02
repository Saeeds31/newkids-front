<!-- src/components/manager/lesson/LessonModal.vue -->
<template>
  <BaseModal
    :showClose="true"
    :model-value="show"
    @update:modelValue="onModelUpdate"
    content-class="px-[16px] pt-[14px] pb-[16px]"
    :overflow-visible="true"
  >
    <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
      <label
        class="relative mb-[14px] block h-[152px] cursor-pointer overflow-hidden rounded-[14px] border border-dashed border-[#D9D9D9] bg-[#F4F4F4]"
      >
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          class="hidden"
          @change="onImageChange"
        />

        <img
          v-if="imagePreview"
          :src="imagePreview"
          alt="پیش‌نمایش"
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

        <button
          type="button"
          class="absolute bottom-[-8px] right-[12px] flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FFC83D] text-[#2B2B2B] shadow-[0_6px_16px_rgba(255,200,61,0.35)]"
          @click.prevent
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
        </button>
      </label>

      <div class="mb-[10px] text-right">
        <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
          اسم درس:
        </label>
        <input
          v-model.trim="form.name"
          type="text"
          required
          class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
          :class="{ '!border-[#EF4444]/50': validationErrors.name }"
          placeholder="مثل ریاضی"
        />
        <p
          v-if="validationErrors.name"
          class="mt-1 text-right text-[11px] text-[#EF4444]"
        >
          {{ validationErrors.name }}
        </p>
      </div>

      <div
        v-if="store.error && show"
        class="mb-[8px] rounded-[10px] border border-red-200 bg-red-50 p-2 text-right text-[11px] text-red-600"
      >
        {{ store.error }}
      </div>

      <div class="mt-[10px] border-t border-[#D7D7D7] pt-[14px]">
        <button
          type="submit"
          :disabled="store.submitting || !isFormValid"
          @click="onSubmit"
          class="h-[32px] min-w-[86px] rounded-full px-5 text-[12px] font-bold transition"
          :class="
            isFormValid && !store.submitting
              ? 'bg-[#FFC83D] text-[#3A3120] shadow-[0_6px_16px_rgba(255,200,61,0.35)] hover:bg-[#F5BE2E]'
              : 'bg-[#E5E7EB] text-[#A3A3A3]'
          "
        >
          {{ store.submitting ? "در حال ارسال..." : "ذخیره" }}
        </button>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import { computed, reactive, ref, watch, nextTick } from "vue";
import { toast } from "vue3-toastify";
import { useManagerLessonsStore } from "@/stores/manager/lessons";
import BaseModal from "@/components/common/BaseModal.vue";
import UploadIcon from "@/assets/icons/document-upload.svg";

const uploadIconModules = import.meta.glob("@/assets/icons/document-upload.*", {
  eager: true,
  import: "default",
});
const uploadIcon = Object.values(uploadIconModules)[0] || "";

const props = defineProps({
  show: Boolean,
  mode: { type: String, default: "create" },
  lesson: { type: Object, default: null },
  year: { type: [String, Number], default: 1405 },
});

const emit = defineEmits(["close", "saved"]);

const store = useManagerLessonsStore();
const fileInput = ref(null);
const imagePreview = ref(null);

const isEditing = computed(() => props.mode === "edit");
const isFormValid = computed(() => String(form.name || "").trim().length > 0);

const form = reactive({
  name: "",
  academic_year: String(props.year || 1405),
  image: null,
});

const validationErrors = reactive({ name: "", image: "" });

function onModelUpdate(v) {
  if (!v) onClose();
}

function resetForm() {
  form.name = "";
  form.academic_year = String(props.year || 1405);
  form.image = null;
  imagePreview.value = null;
  validationErrors.name = "";
  validationErrors.image = "";
  if (fileInput.value) fileInput.value.value = "";
}

function populateForEdit() {
  if (props.lesson) {
    form.name = props.lesson.name || "";
    form.academic_year = String(props.lesson.academic_year || props.year);
    form.image = null;
    imagePreview.value = null;
  }
}

watch(
  () => props.show,
  async (newVal) => {
    if (newVal) {
      resetForm();
      if (isEditing.value) {
        await nextTick();
        populateForEdit();
      }
    }
  },
);

function onImageChange(e) {
  const file = e.target.files?.[0];
  if (!file) return;

  if (file.size > 2 * 1024 * 1024) {
    validationErrors.image = "حجم تصویر نباید بیشتر از ۲ مگابایت باشد";
    form.image = null;
    imagePreview.value = null;
    if (fileInput.value) fileInput.value.value = "";
    return;
  }

  validationErrors.image = "";
  form.image = file;

  const reader = new FileReader();
  reader.onload = (ev) => {
    imagePreview.value = ev.target?.result || null;
  };
  reader.readAsDataURL(file);
}

function validate() {
  validationErrors.name = "";
  if (!form.name) {
    validationErrors.name = "نام درس الزامی است";
    return false;
  }
  return true;
}

async function onSubmit() {
  if (!validate()) return;

  try {
    const payload = {
      name: form.name,
      academic_year: form.academic_year,
      image: form.image || undefined,
    };

    if (isEditing.value) {
      await store.updateLesson(props.lesson.id, payload);
      toast.success("درس با موفقیت ویرایش شد");
    } else {
      await store.addLesson(payload);
      toast.success("درس جدید با موفقیت ایجاد شد");
    }

    emit("saved");
  } catch (_) {}
}

function onClose() {
  emit("close");
}
</script>
