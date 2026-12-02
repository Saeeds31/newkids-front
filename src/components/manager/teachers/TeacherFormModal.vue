<!-- src/components/manager/teachers/TeacherFormModal.vue -->
<template>
    <BaseModal v-model="localOpen" content-class="px-[16px] pt-[14px] pb-[16px]" :overflow-visible="true">
        <div class="flex max-h-[calc(90vh-28px)] flex-col overflow-y-auto">
            <!-- Avatar Upload -->
            <label
                class="relative mb-[14px] block h-[152px] cursor-pointer  rounded-[14px] border border-dashed border-[#D9D9D9] bg-[#F4F4F4]">
                <input type="file" class="hidden" accept="image/*" @change="onFileChange" />

                <img v-if="previewUrl" :src="previewUrl" class="h-full w-full object-cover" />

                <div v-else class="flex h-full w-full flex-col items-center justify-center px-4 text-center">
                    <UploadIcon class="mb-2 opacity-45" />

                    <p class="text-[11px] leading-4 text-[#6B7280]">
                        Drag&Drop or click to upload
                    </p>
                    <p class="mt-1 text-[10px] leading-4 text-[#9CA3AF]">
                        (JPEG, PNG, Max: 2MB)
                    </p>
                </div>

                <span
                    class="absolute bottom-[-8px] right-[12px] flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FFC83D] text-[#2B2B2B] shadow-[0_6px_16px_rgba(255,200,61,0.35)]">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor" stroke-width="1.8">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.5-4.5a2 2 0 012.828 0L16 16" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M14 14l1.5-1.5a2 2 0 012.828 0L20 14" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.5 8.5h.01" />
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </span>
            </label>

            <div class="space-y-[10px]">
                <!-- نام و نام خانوادگی -->
                <div class="grid grid-cols-2 gap-3">
                    <div class="text-right">
                        <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                            نام:
                        </label>
                        <input v-model.trim="form.first_name" type="text"
                            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                            placeholder="نام را وارد کنید" />
                    </div>

                    <div class="text-right">
                        <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                            نام خانوادگی:
                        </label>
                        <input v-model.trim="form.last_name" type="text"
                            class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                            placeholder="نام خانوادگی را وارد کنید" />
                    </div>
                </div>

                <!-- موبایل -->
                <div class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        شماره موبایل:
                    </label>
                    <input v-model.trim="form.mobile" type="text" maxlength="11"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="09XXXXXXXXX" @input="formatMobile" />
                </div>

                <!-- کد ملی -->
                <div class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        کد ملی:
                    </label>
                    <input v-model.trim="form.national_code" type="text" maxlength="10"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="کد ملی را وارد کنید" />
                </div>

                <!-- رمز عبور (فقط در حالت ایجاد یا در صورت نیاز) -->
                <div v-if="mode === 'create'" class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        رمز عبور:
                    </label>
                    <input v-model="form.password" type="password"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="رمز عبور را وارد کنید" />
                </div>

                <div v-if="mode === 'create'" class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        تکرار رمز عبور:
                    </label>
                    <input v-model="form.password_confirmation" type="password"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="رمز عبور را مجدداً وارد کنید" />
                </div>

                <!-- تحصیلات -->
                <div class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        تحصیلات:
                    </label>
                    <input v-model.trim="form.education" type="text"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="مدرک تحصیلی را وارد کنید" />
                </div>

                <!-- رشته تحصیلی -->
                <div class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        رشته تحصیلی:
                    </label>
                    <input v-model.trim="form.education_field" type="text"
                        class="h-[34px] w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="رشته تحصیلی را وارد کنید" />
                </div>

                <!-- سابقه کاری -->
                <div class="text-right">
                    <label class="mb-[6px] block text-[13px] font-bold text-[#1F2937]">
                        سابقه کاری:
                    </label>
                    <textarea v-model.trim="form.job_history" rows="2"
                        class="w-full rounded-[6px] border border-transparent bg-[#F5F8FC] px-3 py-2 text-right text-[12px] text-[#374151] outline-none transition placeholder:text-[#B9C0CA] focus:border-[#F4C542]/60"
                        placeholder="سابقه کاری را وارد کنید" />
                </div>

                <!-- وضعیت فعال -->
                <div class="text-right flex items-center gap-4">
                    <label class="text-[13px] font-bold text-[#1F2937]">
                        وضعیت:
                    </label>
                    <div class="flex items-center gap-4">
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input v-model="form.is_active" type="radio" :value="true"
                                class="w-4 h-4 accent-[#F4C542]" />
                            <span class="text-sm">فعال</span>
                        </label>
                        <label class="flex items-center gap-2 cursor-pointer">
                            <input v-model="form.is_active" type="radio" :value="false"
                                class="w-4 h-4 accent-[#F4C542]" />
                            <span class="text-sm">غیرفعال</span>
                        </label>
                    </div>
                </div>
            </div>

            <div class="mt-[12px] border-t border-[#D7D7D7] pt-[14px]">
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
import UploadIcon from "@/assets/icons/document-upload.svg";

const props = defineProps({
    modelValue: { type: Boolean, default: false },
    mode: { type: String, default: "create" },
    initialData: { type: Object, default: null },
    submitting: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "submit"]);

const localOpen = computed({
    get: () => props.modelValue,
    set: (v) => emit("update:modelValue", v),
});

const form = reactive({
    id: null,
    first_name: "",
    last_name: "",
    mobile: "",
    password: "",
    password_confirmation: "",
    avatar: null,
    is_active: true,
    national_code: "",
    education: "",
    education_field: "",
    job_history: "",
    expertise_ids: [],
});

const previewUrl = ref("");

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
    if (!path) return "";
    if (/^https?:\/\//i.test(path)) return path;
    return IMAGE_BASE + String(path).replace(/^\/+/, "");
}

function formatMobile() {
    form.mobile = form.mobile.replace(/[^0-9]/g, "");
}

watch(
    () => [props.modelValue, props.initialData, props.mode],
    ([open]) => {
        if (!open) return;

        if (props.mode === "edit" && props.initialData) {
            form.id = props.initialData.id ?? null;
            form.first_name = props.initialData.first_name ?? "";
            form.last_name = props.initialData.last_name ?? "";
            form.mobile = props.initialData.mobile ?? "";
            form.password = "";
            form.password_confirmation = "";
            form.is_active = props.initialData.is_active ?? true;
            form.national_code = props.initialData.national_code ?? "";
            form.education = props.initialData.education ?? "";
            form.education_field = props.initialData.education_field ?? "";
            form.job_history = props.initialData.job_history ?? "";
            form.expertise_ids = props.initialData.expertise_ids ?? [];

            previewUrl.value = resolveImageUrl(
                props.initialData.avatar_url || props.initialData.avatar || ""
            );
        } else {
            form.id = null;
            form.first_name = "";
            form.last_name = "";
            form.mobile = "";
            form.password = "";
            form.password_confirmation = "";
            form.avatar = null;
            form.is_active = true;
            form.national_code = "";
            form.education = "";
            form.education_field = "";
            form.job_history = "";
            form.expertise_ids = [];
            previewUrl.value = "";
        }
    },
    { immediate: true }
);

const isValid = computed(() => {
    const baseValid =
        form.first_name.trim().length >= 2 &&
        form.last_name.trim().length >= 2 &&
        /^09[0-9]{9}$/.test(form.mobile) &&
        /^[0-9]{10}$/.test(form.national_code) &&
        form.education.trim().length > 0 &&
        form.education_field.trim().length > 0;

    if (props.mode === "create") {
        return (
            baseValid &&
            form.password.length >= 6 &&
            form.password === form.password_confirmation
        );
    }

    return baseValid;
});

function onFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    form.avatar = file;

    const reader = new FileReader();
    reader.onload = () => {
        previewUrl.value = String(reader.result || "");
    };
    reader.readAsDataURL(file);
}

function submitForm() {
    const payload = {
        id: form.id ?? null,
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        mobile: form.mobile,
        is_active: form.is_active,
        national_code: form.national_code,
        education: form.education.trim(),
        education_field: form.education_field.trim(),
        job_history: form.job_history.trim() || null,
        expertise_ids: form.expertise_ids,
    };

    if (props.mode === "create") {
        payload.password = form.password;
        payload.password_confirmation = form.password_confirmation;
    }

    if (form.avatar instanceof File) {
        payload.avatar = form.avatar;
    }

    emit("submit", payload);
}
</script>