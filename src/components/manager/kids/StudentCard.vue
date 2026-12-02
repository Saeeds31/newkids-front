<!-- src/components/manager/kids/StudentCard.vue -->
<template>
  <div class="bg-white rounded-3xl border border-gray-200 shadow-sm px-5 pt-5 pb-4 flex flex-col items-stretch gap-4">
    <!-- آواتار (دایره کامل) -->
    <div class="flex justify-center">
      <div class="w-24 h-24 rounded-full overflow-hidden border-4 border-amber-200 shadow-md">
        <img :src="resolveImageUrl(kidAvatar)" :alt="studentFullName" class="w-full h-full object-cover"
          @error="handleImageError" />
      </div>
    </div>

    <!-- نام و نام‌خانوادگی -->
    <div class="text-center">
      <h3 class="text-lg font-bold text-gray-900">{{ studentFullName }}</h3>
    </div>

    <!-- شماره والد -->
    <div class="text-center">
      <p class="text-sm font-medium text-gray-700" dir="ltr">
        {{ parentMobileFormatted }}
      </p>
    </div>

    <!-- خط -->
    <div class="border-t border-gray-200"></div>

    <!-- ردیف والدین و تاریخ -->
    <div class="flex items-center justify-between">
      <div class="text-right">
        <p class="text-[11px] text-gray-500 mb-0.5">نام والد:</p>
        <p class="text-sm font-semibold text-gray-800">{{ parentFullName }}</p>
      </div>
      <div class="text-left">
        <p class="text-[11px] text-right text-gray-500 mb-0.5">تاریخ ورود:</p>
        <p class="text-sm font-semibold text-gray-800">{{ formattedRegisterDate }}</p>
      </div>
    </div>

    <!-- خط -->
    <div class="border-t border-gray-200"></div>

    <!-- دکمه‌ها -->
    <div class="flex items-center justify-between gap-3">
      <button @click="$emit('edit', kid)"
        class="flex-1 flex items-center justify-center gap-2 text-sm py-2 rounded-xl border border-amber-300 text-amber-600 bg-amber-50 hover:bg-amber-100 transition-colors duration-200">
        <PencilIcon class="w-4 h-4" />
        ویرایش
      </button>
      <button @click="$emit('delete', kid)"
        class="flex-1 flex items-center justify-center gap-2 text-sm py-2 rounded-xl border border-red-300 text-red-600 bg-red-50 hover:bg-red-100 transition-colors duration-200">
        <TrashIcon class="w-4 h-4" />
        حذف
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { formatToPersianDate, formatMobileNumber } from "@/utils/dateFormatter";
import PencilIcon from "@/assets/icons/edit.svg?component";
import TrashIcon from "@/assets/icons/trash.svg?component";
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

const props = defineProps({
  kid: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(["edit", "delete"]);

const imageError = ref(false);
const handleImageError = () => (imageError.value = true);
const defaultAvatar = "/images/default-avatar.png";

// آواتار دانش‌آموز
const kidAvatar = computed(() => {

  // اول آواتار خود دانش‌آموز رو بررسی می‌کنیم
  if (props.kid.avatar) return props.kid.avatar;

  // اگر آواتار دانش‌آموز null بود، از آواتار والد استفاده می‌کنیم
  if (props.kid.parent?.avatar) return props.kid.parent.avatar;

  return null;
});

// نام کامل دانش‌آموز
const studentFullName = computed(() => {
  const firstName = props.kid.first_name || "";
  const lastName = props.kid.last_name || "";
  const fullName = `${firstName} ${lastName}`.trim();
  return fullName || "بدون نام";
});

// نام کامل والدین (از آبجکت parent)
const parentFullName = computed(() => {
  if (!props.kid.parent) return "بدون نام";

  const firstName = props.kid.parent.first_name || "";
  const lastName = props.kid.parent.last_name || "";
  const fullName = `${firstName} ${lastName}`.trim();

  return fullName || "بدون نام";
});

// شماره موبایل والد (از آبجکت parent)
const parentMobileFormatted = computed(() => {
  return formatMobileNumber(props.kid.parent?.mobile);
});

// تاریخ ورود فرمت شده (شمسی)
const formattedRegisterDate = computed(() => {
  return formatToPersianDate(props.kid.created_at, "YYYY/MM/DD");
});
</script>

<style scoped>
/* برای نمایش صحیح شماره موبایل از چپ به راست */
.ltr {
  direction: ltr;
  unicode-bidi: isolate;
  text-align: left;
}

/* افکت‌های hover برای دکمه‌ها */
button {
  transition: all 0.2s ease;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
