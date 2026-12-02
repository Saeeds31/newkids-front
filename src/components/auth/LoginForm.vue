<!-- src/components/auth/LoginForm.vue -->
<template>
  <form class="space-y-6" @submit.prevent="onSubmit">
    <!-- مرحله شماره موبایل -->
    <div v-if="step === 'mobile'" class="space-y-6">
      <header class="space-y-2 text-right">
        <h1 class="text-2xl font-bold text-gray-900">ورود به سیستم</h1>
        <p class="text-sm font-medium text-gray-500">
          لطفاً شماره موبایل خود را وارد کنید.
        </p>
      </header>

      <BaseInput
        v-model="phone"
        placeholder="09** *** ****"
        inputmode="numeric"
        clearable
        @clear="phone = ''"
        dir="ltr"
      />

      <BaseButton :disabled="!isValid" type="submit"> ورود </BaseButton>

      <p
        v-if="errorMessage"
        class="text-sm text-red-600 text-center font-medium"
      >
        {{ errorMessage }}
      </p>

      <div class="pt-1 text-center">
        <a
          href="tel:02100000000"
          class="text-sm font-medium text-brand-link hover:underline"
        >
          تماس با پشتیبانی
        </a>
      </div>
    </div>

    <!-- مرحله OTP / رمز عبور -->
    <div v-else class="space-y-6">
      <div class="flex items-center justify-between">
        <div class="text-sm text-gray-800 font-bold" dir="ltr">
          {{ maskedPhone }}
        </div>
        <button
          type="button"
          class="text-brand-link text-sm"
          @click="editPhone"
        >
          تغییر شماره موبایل
        </button>
      </div>

      <!-- سوییچ حرفه‌ای بین OTP و رمز عبور -->
      <div class="flex items-center gap-2 rounded-xl bg-gray-100 p-1 text-sm">
        <button
          type="button"
          class="flex-1 rounded-lg py-3 transition"
          :class="
            loginMode === 'password'
              ? 'bg-brand-400 text-gray-900 shadow-sm font-semibold'
              : 'text-gray-500'
          "
          @click="setLoginMode('password')"
        >
          ورود با رمز
        </button>
        <button
          type="button"
          class="flex-1 rounded-lg py-2 transition"
          :class="
            loginMode === 'otp'
              ? 'bg-brand-400 text-gray-900 shadow-sm font-semibold'
              : 'text-gray-500'
          "
          @click="setLoginMode('otp')"
        >
          ورود با کد
        </button>
      </div>

      <!-- حالت رمز عبور -->
      <div v-if="loginMode === 'password'" class="space-y-4">
        <BaseInput
          v-model="password"
          type="password"
          autocomplete="current-password"
          placeholder="رمز را وارد کنید"
          :password-toggle="true"
          dir="ltr"
          inputClass="text-left placeholder:text-right"
          @clear="password = ''"
        />

        <BaseButton
          :disabled="!isPasswordValid"
          type="button"
          @click="verifyPassword"
        >
          ورود
        </BaseButton>
      </div>

      <!-- حالت OTP -->
      <div v-else class="space-y-6">
        <p class="text-sm font-medium text-gray-500 text-right">
          کد ۶ رقمی ارسال شده را وارد کنید.
        </p>

        <OtpInput v-model="otp" @complete="verifyOtp" />

        <BaseButton
          :disabled="otp.length !== 6"
          type="button"
          @click="verifyOtp"
        >
          ورود
        </BaseButton>

        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs text-gray-700">
            <div class="text-left" dir="ltr">{{ formatted }}</div>
            <button
              type="button"
              :disabled="remaining > 0"
              @click="resendOtp"
              :class="
                remaining > 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-brand-link'
              "
            >
              ارسال مجدد
            </button>
          </div>

          <div class="relative h-[3px] bg-gray-300 rounded">
            <div
              class="absolute right-0 top-0 h-[3px] bg-red-500 shadow-2xl rounded"
              :style="{ width: percentElapsed + '%' }"
            ></div>
          </div>
        </div>
      </div>

      <!-- نمایش خطا در این مرحله هم -->
      <p
        v-if="errorMessage"
        class="text-sm text-red-600 text-center font-medium"
      >
        {{ errorMessage }}
      </p>

      <div class="text-center">
        <a
          href="tel:02100000000"
          class="text-sm font-medium text-brand-link hover:underline"
        >
          تماس با پشتیبانی
        </a>
      </div>
    </div>
  </form>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { toast } from "vue3-toastify";
import BaseButton from "@/components/ui/BaseButton.vue";
import BaseInput from "@/components/ui/BaseInput.vue";
import { useOtpTimer } from "@/composables/useOtpTimer";
import OtpInput from "./OtpInput.vue";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const step = ref("mobile");
const loginMode = ref("password");
const phone = ref("");
const otp = ref("");
const password = ref("");
const loading = ref(false);
const errorMessage = ref("");
const otpSent = ref(false); // آیا کد برای این شماره ارسال شده؟

const phonePattern = /^09\d{9}$/;
const isValid = computed(() => phonePattern.test(phone.value));
const isPasswordValid = computed(() => password.value.trim().length >= 6);

const { formatted, percentElapsed, reset, start, stop, remaining } =
  useOtpTimer(125);

const maskedPhone = computed(() => {
  const d = phone.value.replace(/\D/g, "").slice(0, 11);
  return d.replace(/(\d{4})(\d{3})(\d{0,4})/, (m, a, b, c) =>
    [a, b, c].filter(Boolean).join(" "),
  );
});

function goByRole() {
  const role = auth.role;
  if (role === "teacher") router.push("/teacher");
  else if (role === "parent") router.push("/parent");
  else router.push("/manager");
}
function onSubmit() {
  if (loading.value) return;

  if (step.value === "mobile") {
    handleSubmit();
  } else if (loginMode.value === "password") {
    verifyPassword();
  } else {
    verifyOtp();
  }
}
// مرحله اول: فقط بررسی وجود کاربر، بدون ارسال کد
async function handleSubmit() {
  if (!isValid.value || loading.value) return;
  errorMessage.value = "";
  loading.value = true;
  try {
    await auth.checkLogin(phone.value);

    step.value = "otp";
    otp.value = "";
    password.value = "";
    otpSent.value = false; // هنوز کدی ارسال نشده
    loginMode.value = "password"; // پیش‌فرض: ورود با رمز
    stop();
  } catch (e) {
    const msg =
      e?.response?.data?.message || "شماره موبایل یافت نشد یا خطا در ارتباط.";
    console.log(e?.response?.status, e?.response?.data);
    errorMessage.value = msg;
    toast.error(msg);
  } finally {
    loading.value = false;
  }
}

// تابع کمکی برای ارسال کد و مدیریت تایمر
async function sendOtpCode() {
  loading.value = true;
  errorMessage.value = "";
  try {
    await auth.sendOtp(phone.value);
    otpSent.value = true;
    reset(125);
    start();
    toast.success("کد تأیید برای شما ارسال شد.");
  } catch (e) {
    const msg = e?.response?.data?.message || "ارسال کد انجام نشد.";
    errorMessage.value = msg;
    toast.error(msg);
    loginMode.value = "password"; // در صورت خطا، برگشت به حالت رمز
  } finally {
    loading.value = false;
  }
}

async function resendOtp() {
  if (remaining.value > 0 || loading.value) return;
  await sendOtpCode();
  toast.info("کد جدید ارسال شد.");
}

async function verifyOtp() {
  if (otp.value.length !== 6 || loading.value) return;
  errorMessage.value = "";
  loading.value = true;
  try {
    await auth.verifyOtp(phone.value, otp.value);
    stop();
    toast.success("خوش آمدید! در حال انتقال...");
    goByRole();
  } catch (e) {
    if (e?.response?.status === 422) {
      const errors = e.response.data.errors;
      const msg = errors?.token?.[0] || "کد وارد شده معتبر نیست.";
      errorMessage.value = msg;
      toast.error(msg);
    } else {
      const msg = e?.response?.data?.message || "خطا در ارتباط با سرور";
      errorMessage.value = msg;
      toast.error(msg);
    }
  } finally {
    loading.value = false;
  }
}

async function verifyPassword() {
  if (!isPasswordValid.value || loading.value) return;
  errorMessage.value = "";
  loading.value = true;
  try {
    await auth.loginWithPassword(phone.value, password.value);
    stop();
    toast.success("خوش آمدید! در حال انتقال...");
    goByRole();
  } catch (e) {
    const msg = e?.response?.data?.message || "رمز عبور اشتباه است.";
    errorMessage.value = msg;
    toast.error(msg);
  } finally {
    loading.value = false;
  }
}

function editPhone() {
  stop();
  step.value = "mobile";
  errorMessage.value = "";
  otpSent.value = false; // با تغییر شماره، کد باید دوباره ارسال شود
}

// ارسال کد فقط زمانی که کاربر تب «ورود با کد» را انتخاب می‌کند
async function setLoginMode(mode) {
  if (loginMode.value === mode) return;
  loginMode.value = mode;
  errorMessage.value = "";

  if (mode === "password") {
    stop();
    return;
  }

  // mode === "otp"
  if (!otpSent.value) {
    await sendOtpCode(); // اولین بار: ارسال کد
  } else {
    // قبلاً ارسال شده: فقط مدیریت تایمر
    if (remaining.value <= 0) reset(125);
    start();
  }
}
</script>
