<!-- src/components/ui/DatePicker.vue -->
<template>
  <div id="date-picker" class="relative">
    <input
      :value="formattedJalaliDate"
      @click="toggleCalendar"
      type="text"
      readonly
      :class="inputClass"
      :placeholder="placeholder"
    />

    <div
      v-if="showCalendar"
      id="date-picker-main"
      class="absolute z-50 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-4 rtl"
      style="width: 320px"
    >
      <!-- هدر تقویم -->
      <div class="flex items-center justify-between mb-4">
        <button
          @click="prevYear"
          class="p-2 hover:bg-gray-100 rounded-full"
          type="button"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M11 19l-7-7 7-7m8 14l-7-7 7-7"
            />
          </svg>
        </button>
        <button
          @click="prevMonth"
          class="p-2 hover:bg-gray-100 rounded-full"
          type="button"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div class="text-sm font-bold text-gray-800">
          {{ currentJalaliYear }} / {{ currentJalaliMonthName }}
        </div>

        <button
          @click="nextMonth"
          class="p-2 hover:bg-gray-100 rounded-full"
          type="button"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
        <button
          @click="nextYear"
          class="p-2 hover:bg-gray-100 rounded-full"
          type="button"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 5l7 7-7 7M5 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      <!-- روزهای هفته -->
      <div class="grid grid-cols-7 gap-1 mb-2">
        <div
          v-for="day in persianDays"
          :key="day"
          class="text-center text-xs text-gray-500 py-1"
        >
          {{ day }}
        </div>
      </div>

      <!-- روزهای ماه -->
      <div class="grid grid-cols-7 gap-1">
        <div
          v-for="day in jalaliDaysInMonth"
          :key="day.jalaliDate"
          @click="selectJalaliDate(day.jalaliDate)"
          :class="[
            'text-center text-sm py-2 rounded-lg cursor-pointer transition-colors',
            day.isCurrentMonth
              ? 'text-gray-800 hover:bg-gray-100'
              : 'text-gray-400',
            isSelectedJalali(day.jalaliDate)
              ? 'bg-amber-400 text-white hover:bg-amber-500'
              : '',
            isTodayJalali(day.jalaliDate) ? 'border border-amber-300' : '',
          ]"
        >
          {{ day.day }}
        </div>
      </div>

      <!-- دکمه‌های امروز و پاک کردن -->
      <div class="flex justify-between mt-4 pt-4 border-t border-gray-100">
        <button
          @click="selectToday"
          class="px-3 py-1.5 text-xs font-medium text-amber-600 hover:bg-amber-50 rounded-lg"
          type="button"
        >
          امروز
        </button>
        <button
          @click="clearDate"
          class="px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
          type="button"
        >
          پاک کردن
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from "vue";
const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  placeholder: {
    type: String,
    default: "انتخاب تاریخ",
  },
  inputClass: {
    type: [String, Array, Object],
    default:
      "h-10 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70 w-full",
  },
});

const emit = defineEmits(["update:modelValue"]);

const showCalendar = ref(false);

// روزهای هفته فارسی
const persianDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

// نام ماه‌های شمسی
const persianMonths = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];

// تبدیل تاریخ میلادی به شمسی
function gregorianToJalali(gy, gm, gd) {
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    355666 +
    365 * gy +
    ~~((gy2 + 3) / 4) -
    ~~((gy2 + 99) / 100) +
    ~~((gy2 + 399) / 400) +
    gd +
    g_d_m[gm - 1];
  let jy = -1595 + 33 * ~~(days / 12053);
  days %= 12053;
  jy += 4 * ~~(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += ~~((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let jm = days < 186 ? 1 + ~~(days / 31) : 7 + ~~((days - 186) / 30);
  let jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return [jy, jm, jd];
}

// تبدیل تاریخ شمسی به میلادی
function jalaliToGregorian(jy, jm, jd) {
  jy += 1595;
  let days =
    -355668 +
    365 * jy +
    ~~(jy / 33) * 8 +
    ~~(((jy % 33) + 3) / 4) +
    jd +
    (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
  let gy = 400 * ~~(days / 146097);
  days %= 146097;
  if (days > 36524) {
    gy += 100 * ~~(--days / 36524);
    days %= 36524;
    if (days >= 365) days++;
  }
  gy += 4 * ~~(days / 1461);
  days %= 1461;
  if (days > 365) {
    gy += ~~((days - 1) / 365);
    days = (days - 1) % 365;
  }
  let gd = days + 1;
  const sal_a = [
    0,
    31,
    (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  let gm;
  for (gm = 0; gm < 13; gm++) {
    let v = sal_a[gm];
    if (gd <= v) break;
    gd -= v;
  }
  return [gy, gm, gd];
}

// تاریخ جاری در تقویم
const currentJalaliDate = ref(getTodayJalali());

// تاریخ امروز شمسی
function getTodayJalali() {
  const now = new Date();
  const [jy, jm, jd] = gregorianToJalali(
    now.getFullYear(),
    now.getMonth() + 1,
    now.getDate(),
  );
  return { year: jy, month: jm, day: jd };
}

// تاریخ انتخاب شده
const selectedJalaliDate = ref(
  props.modelValue ? parseDateString(props.modelValue) : null,
);

// پارس کردن رشته تاریخ (فرمت YYYY-MM-DD یا YYYY/MM/DD)
function parseDateString(dateStr) {
  if (!dateStr) return null;

  // بررسی فرمت YYYY-MM-DD (میلادی)
  if (dateStr.includes("-")) {
    const [year, month, day] = dateStr.split("-").map(Number);
    const [jy, jm, jd] = gregorianToJalali(year, month, day);
    return { year: jy, month: jm, day: jd };
  }

  // بررسی فرمت YYYY/MM/DD (شمسی)
  if (dateStr.includes("/")) {
    const [year, month, day] = dateStr.split("/").map(Number);
    return { year, month, day };
  }

  return null;
}

// فرمت تاریخ شمسی برای نمایش
const formattedJalaliDate = computed(() => {
  if (!selectedJalaliDate.value) return "";
  const { year, month, day } = selectedJalaliDate.value;
  return `${year}/${String(month).padStart(2, "0")}/${String(day).padStart(2, "0")}`;
});

// نام ماه جاری
const currentJalaliMonthName = computed(() => {
  return persianMonths[currentJalaliDate.value.month - 1];
});

const currentJalaliYear = computed(() => currentJalaliDate.value.year);
const currentJalaliMonth = computed(() => currentJalaliDate.value.month);

// روزهای ماه شمسی
const jalaliDaysInMonth = computed(() => {
  const year = currentJalaliYear.value;
  const month = currentJalaliMonth.value;

  // تعداد روزهای ماه شمسی
  const daysInMonth =
    month <= 6 ? 31 : month <= 11 ? 30 : isLeapYearJalali(year) ? 30 : 29;

  // روز اول ماه چه روزی از هفته است (شنبه = 0)
  const firstDayOfMonth = getJalaliWeekday(year, month, 1);

  const days = [];

  // روزهای ماه قبل
  const prevMonthDays = month === 1 ? 29 : month <= 7 ? 31 : 30;
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const prevMonth = month === 1 ? 12 : month - 1;
    const prevYear = month === 1 ? year - 1 : year;
    const day = prevMonthDays - i;
    days.push({
      jalaliDate: `${prevYear}/${prevMonth}/${day}`,
      day: day,
      isCurrentMonth: false,
    });
  }

  // روزهای ماه جاری
  for (let i = 1; i <= daysInMonth; i++) {
    days.push({
      jalaliDate: `${year}/${month}/${i}`,
      day: i,
      isCurrentMonth: true,
    });
  }

  // روزهای ماه بعد
  const remainingDays = 42 - days.length;
  for (let i = 1; i <= remainingDays; i++) {
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    days.push({
      jalaliDate: `${nextYear}/${nextMonth}/${i}`,
      day: i,
      isCurrentMonth: false,
    });
  }

  return days;
});

// بررسی سال کبیسه شمسی
function isLeapYearJalali(year) {
  return (year - 474) % 128 <= 29
    ? (year - 474) % 4 === 0
    : (year - 474) % 4 === 3;
}

// محاسبه روز هفته برای تاریخ شمسی
function getJalaliWeekday(jy, jm, jd) {
  const [gy, gm, gd] = jalaliToGregorian(jy, jm, jd);
  const date = new Date(gy, gm - 1, gd);
  // تبدیل به شنبه=0, یکشنبه=1, ...
  return (date.getDay() + 1) % 7;
}

// توابع ناوبری
function prevMonth() {
  if (currentJalaliDate.value.month === 1) {
    currentJalaliDate.value = {
      year: currentJalaliDate.value.year - 1,
      month: 12,
      day: 1,
    };
  } else {
    currentJalaliDate.value = {
      ...currentJalaliDate.value,
      month: currentJalaliDate.value.month - 1,
      day: 1,
    };
  }
}

function nextMonth() {
  if (currentJalaliDate.value.month === 12) {
    currentJalaliDate.value = {
      year: currentJalaliDate.value.year + 1,
      month: 1,
      day: 1,
    };
  } else {
    currentJalaliDate.value = {
      ...currentJalaliDate.value,
      month: currentJalaliDate.value.month + 1,
      day: 1,
    };
  }
}

function prevYear() {
  currentJalaliDate.value = {
    year: currentJalaliDate.value.year - 1,
    month: currentJalaliDate.value.month,
    day: 1,
  };
}

function nextYear() {
  currentJalaliDate.value = {
    year: currentJalaliDate.value.year + 1,
    month: currentJalaliDate.value.month,
    day: 1,
  };
}

// انتخاب تاریخ
function selectJalaliDate(jalaliDateStr) {
  const [year, month, day] = jalaliDateStr.split("/").map(Number);
  selectedJalaliDate.value = { year, month, day };

  // تبدیل به میلادی و ارسال به فرمت YYYY-MM-DD
  const [gy, gm, gd] = jalaliToGregorian(year, month, day);
  const formattedGregorian = `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;

  emit("update:modelValue", formattedGregorian);
  showCalendar.value = false;
}

// انتخاب امروز
function selectToday() {
  const todayJalali = getTodayJalali();
  selectedJalaliDate.value = todayJalali;
  currentJalaliDate.value = todayJalali;

  const [gy, gm, gd] = jalaliToGregorian(
    todayJalali.year,
    todayJalali.month,
    todayJalali.day,
  );
  const formattedGregorian = `${gy}-${String(gm).padStart(2, "0")}-${String(gd).padStart(2, "0")}`;

  emit("update:modelValue", formattedGregorian);
  showCalendar.value = false;
}

// پاک کردن تاریخ
function clearDate() {
  selectedJalaliDate.value = null;
  emit("update:modelValue", "");
  showCalendar.value = false;
}

// بررسی انتخاب بودن تاریخ
function isSelectedJalali(jalaliDateStr) {
  if (!selectedJalaliDate.value) return false;
  const { year, month, day } = selectedJalaliDate.value;
  return `${year}/${month}/${day}` === jalaliDateStr;
}

// بررسی امروز بودن
function isTodayJalali(jalaliDateStr) {
  const today = getTodayJalali();
  return `${today.year}/${today.month}/${today.day}` === jalaliDateStr;
}

function toggleCalendar() {
  showCalendar.value = !showCalendar.value;
}

// بستن تقویم با کلیک خارج
function handleClickOutside(event) {
  const calendar = event.target.closest(".relative");
  if (!calendar && showCalendar.value) {
    showCalendar.value = false;
  }
}

onMounted(() => {
  document.addEventListener("click", handleClickOutside);

  // اگر مقدار اولیه داریم، تاریخ جاری را بر اساس آن تنظیم کنیم
  if (selectedJalaliDate.value) {
    currentJalaliDate.value = {
      year: selectedJalaliDate.value.year,
      month: selectedJalaliDate.value.month,
      day: 1,
    };
  }
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});

// واکنش به تغییرات props
watch(
  () => props.modelValue,
  (newValue) => {
    selectedJalaliDate.value = newValue ? parseDateString(newValue) : null;
  },
);
</script>

<style scoped>
.rtl {
  direction: rtl;
}
</style>
