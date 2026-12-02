<template>
  <section
    ref="sectionRef"
    class="relative bg-gradient-to-t from-[#fbe59e] via-[#fdc63b] to-[#f7b84c] py-8 max-md:px-4"
  >
    <form
      id="counselingForm"
      @submit.prevent="handleConsultationSubmit"
      class="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-6"
    >
      <!-- Text & Icon Area -->
      <div
        class="flex items-center gap-4  text-right w-full lg:w-auto  max-md:flex-col lg:justify-start"
      >
        <img :src="supportSvg" alt="پشتیبانی" class="w-16 " />

        <div class="text-[#5F4300]">
          <h3 class="font-black text-lg md:text-xl max-md:text-center leading-9">
            برای آینده فرزندتان اولین قدم را بردارید.
          </h3>
          <p class="text-xs md:text-sm opacity-90 mt-1 max-md:text-center">
            همین حالا مشاوره رایگان خود را رزرو کنید.
          </p>
        </div>
      </div>

      <!-- Form Fields Area -->
      <div
        class="flex flex-col sm:flex-row items-start justify-center gap-4 w-full lg:w-auto"
      >
        <!-- Input Name -->
        <div class="w-full sm:w-56 flex flex-col gap-1 text-right relative">
          <label class="text-xs font-bold text-[#5F4300] mr-1">
            نام و نام خانوادگی
          </label>
          <input
            v-model="form.name"
            type="text"
            placeholder="مثال: علی رضایی"
            :disabled="loading"
            :class="[
              'w-full px-4 py-2.5 rounded-lg text-sm bg-white shadow-inner outline-none transition-all border',
              errors.name
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20'
                : 'border-transparent focus:border-[#735200]',
            ]"
          />
          <p
            v-if="errors.name"
            class="text-[10px] text-red-700 font-bold mt-0.5"
          >
            {{ errors.name }}
          </p>
        </div>

        <!-- Input Phone -->
        <div class="w-full sm:w-56 flex flex-col gap-1 text-right relative">
          <label class="text-xs font-bold text-[#5F4300] mr-1">
            شماره تماس
          </label>
          <input
            v-model="form.phone"
            type="tel"
            placeholder="09111701708"
            dir="ltr"
            :disabled="loading"
            :class="[
              'w-full px-4 py-2.5 rounded-lg text-sm bg-white shadow-inner outline-none transition-all border text-left',
              errors.phone
                ? 'border-red-500 focus:border-red-500 ring-1 ring-red-500/20'
                : 'border-transparent focus:border-[#735200]',
            ]"
          />
          <p
            v-if="errors.phone"
            class="text-[10px] text-red-700 font-bold mt-0.5"
          >
            {{ errors.phone }}
          </p>
        </div>

        <!-- Submit Button -->
        <button
          :disabled="loading"
          type="submit"
          class="w-full sm:w-auto bg-black text-white px-8 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-900 active:scale-95 transition-all shadow-md sm:mt-5 h-[42px] disabled:opacity-50 flex items-center justify-center gap-2"
        >
          <svg
            v-if="loading"
            class="animate-spin h-4 w-4 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            ></circle>
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span>{{ loading ? "در حال ارسال..." : "ارسال" }}</span>
        </button>
      </div>
    </form>
  </section>
</template>

<script setup>
import { ref, reactive } from "vue";
import { toast } from "vue3-toastify";
import axios from "axios";
import supportSvg from "@/assets/landing/support.svg?url";

const sectionRef = ref(null);

const form = reactive({
  name: "",
  phone: "",
});

const errors = reactive({
  name: "",
  phone: "",
});

const loading = ref(false);

// اعتبارسنجی فیلدها قبل از ارسال
function validateForm() {
  let isValid = true;
  errors.name = "";
  errors.phone = "";

  // بررسی نام و نام خانوادگی
  if (!form.name.trim()) {
    errors.name = "نام و نام خانوادگی الزامی است";
    isValid = false;
  } else if (form.name.trim().length < 3) {
    errors.name = "نام باید حداقل ۳ کاراکتر باشد";
    isValid = false;
  }

  // بررسی شماره تماس (اعتبارسنجی شماره موبایل ایران)
  const phoneRegex = /^09[0-9]{9}$/;
  if (!form.phone.trim()) {
    errors.phone = "شماره تماس الزامی است";
    isValid = false;
  } else if (!phoneRegex.test(form.phone.trim())) {
    errors.phone = "شماره موبایل معتبر نیست (مثال: 09111234567)";
    isValid = false;
  }

  return isValid;
}

// تابع ارسال فرم مشاوره به همراه Toastify
async function handleConsultationSubmit() {
  if (!validateForm()) {
    toast.warning("لطفاً خطاهای فرم را برطرف کنید", {
      position: "top-right",
      rtl: true,
    });
    return;
  }

  loading.value = true;

  try {
    const fd = new FormData();
    fd.append("full_name", form.name);
    fd.append("mobile", form.phone);
    let res = await axios.post("https://api.newkids.ir/api/consultings", fd);
    if (res.data.success)
      toast.success(
        "درخواست مشاوره شما با موفقیت ثبت شد. به زودی با شما تماس می‌گیریم.",
        {
          position: "top-right",
          rtl: true,
          theme: "colored",
        },
      );

    // ریست فرم پس از موفقیت
    form.name = "";
    form.phone = "";
  } catch (error) {
    console.error("[consultation] error:", error);
    toast.error(
      error?.response?.data?.message ||
        "خطایی در ثبت درخواست رخ داد. مجدداً تلاش کنید.",
      {
        position: "top-right",
        rtl: true,
      },
    );
  } finally {
    loading.value = false;
  }
}

// تابع برای اسکرول به این بخش
const scrollIntoView = () => {
  if (sectionRef.value) {
    sectionRef.value.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

// expose برای استفاده در کامپوننت والد
defineExpose({
  scrollIntoView,
});
</script>
