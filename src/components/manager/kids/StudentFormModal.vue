<!-- src/components/manager/kids/StudentFormModal.vue -->
<template>
  <teleport to="body">
    <div v-if="store.isModalOpen" class="fixed inset-0 z-40 flex items-center justify-center">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="store.closeModal"></div>

      <div
        class="relative z-50 w-full max-w-5xl mx-4 bg-white rounded-3xl border border-gray-200 shadow-xl max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between px-5 py-3 border-b border-gray-100">
          <button type="button"
            class="w-7 h-7 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:bg-gray-50"
            @click="store.closeModal">
            ✕
          </button>

          <h2 class="text-sm font-bold text-gray-800">{{ modalTitle }}</h2>

          <span class="text-2xl">👶</span>
        </div>

        <form @submit.prevent="handleSubmit" class="px-8 py-6 space-y-6">
          <div v-if="errorMessage"
            class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-600">
            {{ errorMessage }}
          </div>

          <!-- بخش‌های مختلف فرم -->
          <div class="flex flex-col md:flex-row gap-8">
            <!-- بخش تصاویر (فقط برای ثبت اولیه) -->
            <div v-if="showIdentitySection" class="md:w-1/3 space-y-4">
              <div>
                <p class="text-sm font-semibold text-gray-700 mb-2">عکس کودک</p>
                <label
                  class="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl px-4 py-6 cursor-pointer hover:border-amber-400 transition">
                  <div class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden mb-2">
                    <img v-if="previewStudentAvatar" :src="previewStudentAvatar" class="w-full h-full object-cover"
                      alt="Student Avatar" />
                    <div v-else class="text-xs text-gray-400">بارگذاری</div>
                  </div>
                  <span class="text-[11px] text-gray-500">حداکثر ۲ مگابایت</span>
                  <input type="file" accept="image/*" class="hidden" @change="onStudentAvatarChange" />
                </label>
              </div>

              <div>
                <p class="text-sm font-semibold text-gray-700 mb-2">عکس والد</p>
                <label
                  class="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl px-4 py-6 cursor-pointer hover:border-amber-400 transition">
                  <div class="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden mb-2">
                    <img v-if="previewParentAvatar" :src="previewParentAvatar" class="w-full h-full object-cover"
                      alt="Parent Avatar" />
                    <div v-else class="text-xs text-gray-400">بارگذاری</div>
                  </div>
                  <span class="text-[11px] text-gray-500">حداکثر ۲ مگابایت</span>
                  <input type="file" accept="image/*" class="hidden" @change="onParentAvatarChange" />
                </label>
              </div>
            </div>

            <!-- فیلدهای فرم -->
            <div class="md:flex-1 flex flex-col md:grid md:grid-cols-2 gap-4 text-sm">
              <!-- بخش ۱: اطلاعات اصلی ثبت دانش‌آموز -->
              <template v-if="showIdentitySection">
                <FormInput v-model="form.first_name" label="نام" placeholder="مثال: حمید" required />
                <FormInput v-model="form.last_name" label="نام خانوادگی" placeholder="مثال: خدادادی" required />
                <FormInput v-model="form.national_code" label="کدملی" placeholder="2110691211" required />

                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">تاریخ تولد</label>
                  <date-picker v-model="form.birth_date" format="jYYYY/jMM/jDD" display-format="jYYYY/jMM/jDD"
                    placeholder="انتخاب تاریخ تولد"
                    :input-class="'h-10 w-full rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70'"
                    :color="'#f59e0b'" :clearable="true" />
                </div>

                <FormInput label="نام والد" v-model="form.parent_first_name" placeholder="نام والد را وارد کنید"
                  required />
                <FormInput label="نام خانوادگی والد" v-model="form.parent_last_name"
                  placeholder="نام خانوادگی والد را وارد کنید" required />
                <FormInput :value="form.parent?.mobile" v-model="form.parent_mobile" label="شماره موبایل والد"
                  placeholder="0912..." required />
                <FormInput v-model="form.parent_password" label="رمز عبور والد" type="password"
                  placeholder="حداقل ۶ کاراکتر" required />

                <!-- Dropdown انتخاب کلاس -->
                <div class="flex flex-col gap-1">
                  <label class="text-xs text-gray-600">کلاس (اجباری)</label>
                  <select v-model.number="form.class_id" :disabled="loadingClasses"
                    class="h-10 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70"
                    required>
                    <option :value="null" disabled>-- انتخاب کلاس --</option>
                    <option v-for="c in classes" :key="c.id" :value="c.id">
                      {{ c.name || c.title || `کلاس ${c.id}` }}
                    </option>
                  </select>
                  <div v-if="loadingClasses" class="text-[11px] text-gray-400">
                    در حال بارگذاری کلاس‌ها...
                  </div>
                  <div v-if="classError" class="text-[11px] text-red-500">
                    {{ classError }}
                  </div>
                </div>
              </template>

              <!-- بخش ۲: اطلاعات تکمیلی (مدال جداگانه) -->
              <template v-if="showInfoSection">
                <FormInput v-model="form.nickname" label="نام مستعار" placeholder="مثال: فرهاد" />
                <FormInput v-model="form.place_of_birth" label="محل تولد" placeholder="مثال: گرگان" />
                <FormInput label="جنسیت" type="select" :options="genderOptions" v-model="form.gender"
                  placeholder="جنسیت کودک را انتخاب کنید" required />
                <FormInput v-model="form.father_name" label="نام پدر" placeholder="نام پدر" />
                <FormInput v-model="form.father_phone" label="تلفن پدر" placeholder="0912..." />
                <FormInput v-model="form.father_job_name" label="شغل پدر" placeholder="شغل پدر" />
                <FormInput v-model="form.father_education" label="تحصیلات پدر" placeholder="تحصیلات پدر" />
                <FormInput v-model="form.mother_name" label="نام مادر" placeholder="نام مادر" />
                <FormInput v-model="form.mother_phone" label="تلفن مادر" placeholder="0912..." />
                <FormInput v-model="form.mother_job_name" label="شغل مادر" placeholder="شغل مادر" />
                <FormInput v-model="form.mother_education" label="تحصیلات مادر" placeholder="تحصیلات مادر" />
                <FormInput v-model="form.number_of_siblings" label="تعداد خواهر/برادر" type="number" placeholder="0" />
                <FormInput v-model="form.birth_order_of_the_child" label="ترتیب تولد کودک" type="number"
                  placeholder="1" />
                <FormInput v-model="form.address" label="آدرس" placeholder="استان، شهر، خیابان..." class="col-span-2" />
                <FormInput v-model="form.latitude" label="عرض جغرافیایی" placeholder="مثال: 35.6892" type="number"
                  step="0.000001" />
                <FormInput v-model="form.longitude" label="طول جغرافیایی" placeholder="مثال: 51.3890" type="number"
                  step="0.000001" />
              </template>

              <!-- بخش ۳: اطلاعات پزشکی -->
              <template v-if="showMedicalSection">
                <FormInput v-model="form.height" label="قد (سانتی‌متر)" placeholder="مثال: 120" type="number"
                  required />
                <FormInput v-model="form.weight" label="وزن (کیلوگرم)" placeholder="مثال: 25" type="number" required />
                <FormInput label="گروه خونی" type="select" :options="bloodTypeOptions" v-model="form.blood_type"
                  placeholder="انتخاب کنید" required />
                <FormInput v-model="form.special_disease" label="بیماری خاص" placeholder="در صورت وجود وارد کنید" />
                <FormInput v-model="form.food_allergy" label="آلرژی غذایی" placeholder="در صورت وجود وارد کنید" />
                <FormInput v-model="form.drug_allergy" label="آلرژی دارویی" placeholder="در صورت وجود وارد کنید" />
                <FormInput v-model="form.skin_sensitivity" label="حساسیت پوستی" placeholder="در صورت وجود وارد کنید" />
                <FormInput v-model="form.sleep_time" label="ساعت خواب" placeholder="مثال: 22:00 تا 06:00" />
                <FormInput v-model="form.sleep_quality" label="کیفیت خواب" placeholder="خوب، متوسط، بد" />
                <FormInput v-model="form.favorite_food" label="غذاهای مورد علاقه"
                  placeholder="غذاهای مورد علاقه کودک" />
                <FormInput v-model="form.unfavorite_food" label="غذاهای نامورد علاقه"
                  placeholder="غذاهایی که کودک دوست ندارد" />
                <FormInput v-model="form.doctor_name" label="نام پزشک" placeholder="نام پزشک کودک" />
                <FormInput v-model="form.doctor_phone" label="شماره پزشک" placeholder="0912..." />
                <FormInput v-model="form.emergency_phone" label="شماره اضطراری" placeholder="0912..." />
              </template>

              <!-- بخش ۴: داروها -->
              <template v-if="showDrugSection">
                <FormInput v-model="drugForm.drug_name" label="نام دارو" placeholder="نام دارو" required />
                <FormInput v-model="drugForm.instructions" label="دستور مصرف" placeholder="دستور مصرف دارو" required
                  class="col-span-2" />
                <FormInput v-model="drugForm.time" label="زمان مصرف" placeholder="صبح، ظهر، شب، هر 8 ساعت" required />
                <FormInput v-model="drugForm.days" label="روزهای مصرف" placeholder="شنبه تا چهارشنبه، روزهای فرد"
                  required />
              </template>
            </div>
          </div>

          <div class="flex justify-end gap-3">
            <button type="button"
              class="h-10 px-5 rounded-full border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              :disabled="submitLoading" @click="store.closeModal">
              انصراف
            </button>
            <button type="submit"
              class="px-6 h-10 rounded-full bg-amber-400 text-white text-sm font-semibold hover:bg-amber-500 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
              :disabled="submitLoading">
              {{ submitLoading ? "در حال ذخیره..." : submitButtonText }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </teleport>
</template>

<script setup>
import {
  reactive,
  onMounted,
  watch,
  computed,
  ref,
  h,
  onBeforeUnmount,
} from "vue";
import { useManagerKidsStore } from "@/stores/manager/kids";
import { managerClassesApi } from "@/api/manager/classes.api";
import { managerStudentsApi } from "@/api/manager/students.api";
import DatePicker from "@/components/ui/DatePicker.vue";

const store = useManagerKidsStore();

const submitLoading = ref(false);
const errorMessage = ref("");

// اعتبارسنجی با نمایش خطای هر فیلد (اختیاری ولی مفید)
const validationErrors = reactive({});

// بخش کلاس‌ها
const classes = ref([]);
const loadingClasses = ref(false);
const classError = ref(null);

async function fetchClasses() {
  loadingClasses.value = true;
  classError.value = null;
  try {
    const data = await managerClassesApi.list();
    const list = Array.isArray(data)
      ? data
      : (data?.data ?? data?.classes ?? []);
    classes.value = list;
    if (list.length === 0) {
      classError.value = "هیچ کلاسی یافت نشد.";
    }
  } catch (e) {
    console.error("fetchClasses error:", e);
    classError.value = e?.response?.data?.message || "خطا در دریافت کلاس‌ها";
    classes.value = [];
  } finally {
    loadingClasses.value = false;
  }
}

onMounted(() => {
  fetchClasses();
});

const isCreate = computed(() => store.modalMode === "create");
const section = computed(() => store.editingSection || "identity");

// تعریف بخش‌های مختلف
const showIdentitySection = computed(() => section.value === "identity");
const showInfoSection = computed(() => section.value === "info");
const showMedicalSection = computed(() => section.value === "medical");
const showDrugSection = computed(() => section.value === "drug");

const modalTitle = computed(() => {
  if (isCreate.value) return "افزودن دانش‌آموز";

  switch (section.value) {
    case "identity":
      return "ویرایش اطلاعات اصلی";
    case "info":
      return "ویرایش اطلاعات تکمیلی";
    case "medical":
      return "ویرایش اطلاعات پزشکی";
    case "drug":
      return "ثبت دارو";
    default:
      return "ویرایش اطلاعات";
  }
});

const submitButtonText = computed(() => {
  if (isCreate.value) return "ثبت دانش‌آموز";

  switch (section.value) {
    case "identity":
      return "ذخیره اطلاعات اصلی";
    case "info":
      return "ذخیره اطلاعات تکمیلی";
    case "medical":
      return "ذخیره اطلاعات پزشکی";
    case "drug":
      return drugForm.id ? "ویرایش دارو" : "افزودن دارو";
    default:
      return "ذخیره";
  }
});

// گزینه‌های جنسیت
const genderOptions = [
  { label: "پسر", value: "male" },
  { label: "دختر", value: "female" },
];

// گزینه‌های گروه خونی
const bloodTypeOptions = [
  { label: "A+", value: "A+" },
  { label: "A-", value: "A-" },
  { label: "B+", value: "B+" },
  { label: "B-", value: "B-" },
  { label: "AB+", value: "AB+" },
  { label: "AB-", value: "AB-" },
  { label: "O+", value: "O+" },
  { label: "O-", value: "O-" },
];

// فرم اصلی
function emptyForm() {
  return {
    // اطلاعات اصلی ثبت
    first_name: "",
    last_name: "",
    national_code: "",
    class_id: null,
    birth_date: "",
    student_avatar: null,
    parent_first_name: "",
    parent_last_name: "",
    parent_mobile: "",
    parent_password: "",
    parent_avatar: null,
    gender: "male",

    // اطلاعات تکمیلی
    nickname: "",
    place_of_birth: "",
    father_name: "",
    father_phone: "",
    father_job_name: "",
    father_education: "",
    mother_name: "",
    mother_phone: "",
    mother_job_name: "",
    mother_education: "",
    number_of_siblings: "",
    birth_order_of_the_child: "",
    address: "",
    latitude: "",
    longitude: "",
    student_id: null,

    // اطلاعات پزشکی
    height: "",
    weight: "",
    blood_type: "",
    special_disease: "",
    food_allergy: "",
    drug_allergy: "",
    skin_sensitivity: "",
    sleep_time: "",
    sleep_quality: "",
    favorite_food: "",
    unfavorite_food: "",
    doctor_name: "",
    doctor_phone: "",
    emergency_phone: "",
  };
}

// فرم داروها
const drugForm = reactive({
  id: null,
  drug_name: "",
  instructions: "",
  time: "",
  days: "",
  student_id: null,
});

const form = reactive(emptyForm());

// مدیریت URLهای blob برای پیش‌نمایش تصاویر
const objectUrls = new Set();
const studentAvatarPreview = ref(null);
const parentAvatarPreview = ref(null);

function registerObjectUrl(url) {
  if (!url || !url.startsWith("blob:")) return;
  objectUrls.add(url);
}

function revokeObjectUrl(url) {
  if (!url || !objectUrls.has(url)) return;
  URL.revokeObjectURL(url);
  objectUrls.delete(url);
}

function clearAllObjectUrls() {
  objectUrls.forEach((url) => URL.revokeObjectURL(url));
  objectUrls.clear();
}

onBeforeUnmount(() => {
  clearAllObjectUrls();
});

function setPreview(targetRef, value) {
  revokeObjectUrl(targetRef.value);

  if (value instanceof File) {
    const url = URL.createObjectURL(value);
    registerObjectUrl(url);
    targetRef.value = url;
    return;
  }

  if (typeof value === "string" && value.trim() !== "") {
    targetRef.value = value;
    return;
  }

  targetRef.value = null;
}

const previewStudentAvatar = computed(() => studentAvatarPreview.value);
const previewParentAvatar = computed(() => parentAvatarPreview.value);

function resetForm() {
  const defaults = emptyForm();
  Object.keys(defaults).forEach((key) => {
    form[key] = defaults[key];
  });

  // ریست فرم داروها
  drugForm.id = null;
  drugForm.drug_name = "";
  drugForm.instructions = "";
  drugForm.time = "";
  drugForm.days = "";
  drugForm.student_id = null;

  errorMessage.value = "";
  resetValidationErrors();
  setPreview(studentAvatarPreview, null);
  setPreview(parentAvatarPreview, null);
}

function resetValidationErrors() {
  Object.keys(validationErrors).forEach((key) => delete validationErrors[key]);
}

// تبدیل تاریخ به YYYY-MM-DD برای استفاده در input[type="date"]
function formatDateForInput(dateStr) {
  if (!dateStr) return "";
  // تلاش برای تبدیل تاریخ‌های میلادی یا شمسی احتمالی
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return ""; // اگر تاریخ نامعتبر باشد خالی بماند
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
let infoKeys = [
  "nickname",
  "place_of_birth",
  "gender",
  "father_name",
  "father_phone",
  "father_job_name",
  "father_education",
  "mother_name",
  "mother_phone",
  "mother_job_name",
  "mother_education",
  "number_of_siblings",
  "birth_order_of_the_child",
  "address",
  "latitude",
  "longitude"
];
let medical_informationKeys = [
  "height",
  "weight",
  "blood_type",
  "special_disease",
  "food_allergy",
  "drug_allergy",
  "skin_sensitivity",
  "sleep_time",
  "sleep_quality",
  "favorite_food",
  "unfavorite_food",
  "doctor_name",
  "doctor_phone",
  "emergency_phone"
]
function fillForm(kid) {
  const defaults = emptyForm();

  // کپی اطلاعات اصلی
  Object.keys(defaults).forEach((key) => {
    // برای birth_date تبدیل فرمت انجام دهیم
    if (key === "birth_date" && kid?.birth_date) {
      form.birth_date = formatDateForInput(kid.birth_date);
    } else if (key.includes('parent')) {
      form[key] = kid.parent ? kid.parent[key.slice(key.indexOf('_') + 1)] : defaults[key]
    } else if (infoKeys.includes(key)) {
      form[key] = kid.info ? kid.info[key] : defaults[key]

    } else if (medical_informationKeys.includes(key)) {
      form[key] = kid.medical_information ? kid.medical_information[key] : defaults[key]
    } else {
      form[key] = kid?.[key] ?? defaults[key];
    }
  });

  // تنظیم student_id برای ویرایش
  if (kid?.id) {
    form.student_id = kid.id;
    drugForm.student_id = kid.id;
  }

  // تنظیم پیش‌نمایش آواتارها
  setPreview(
    studentAvatarPreview,
    kid?.student_avatar_url || kid?.avatar || null,
  );
  setPreview(
    parentAvatarPreview,
    kid?.parent_avatar_url || kid?.parent_avatar || null,
  );
}

watch(
  () => store.isModalOpen,
  (isOpen) => {
    if (!isOpen) {
      resetForm();
      clearAllObjectUrls();
      return;
    }

    if (store.editingKid) {
      fillForm(store.editingKid);
    } else {
      resetForm();
    }
  },
  { immediate: true },
);

watch(
  () => store.editingKid,
  (kid) => {
    if (store.isModalOpen) {
      if (kid) fillForm(kid);
      else resetForm();
    }
  },
  { deep: true },
);

function onStudentAvatarChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  form.student_avatar = file;
  setPreview(studentAvatarPreview, file);
}

function onParentAvatarChange(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  form.parent_avatar = file;
  setPreview(parentAvatarPreview, file);
}

// فشرده‌سازی تصویر
async function compressImage(
  file,
  maxWidth = 800,
  maxHeight = 800,
  quality = 0.6,
) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            const compressedFile = new File([blob], file.name, {
              type: "image/jpeg",
            });
            resolve(compressedFile);
          } else {
            reject(new Error("فشرده‌سازی ناموفق"));
          }
        },
        "image/jpeg",
        quality,
      );
    };
    img.onerror = () => reject(new Error("خطا در بارگذاری تصویر"));
    img.src = URL.createObjectURL(file);
  });
}

// اعتبارسنجی (نسخه کامل با جزئیات خطاها)
function validate() {
  resetValidationErrors();
  const errors = [];

  if (showIdentitySection.value && isCreate.value) {
    if (!form.first_name.trim()) {
      validationErrors.first_name = "نام کودک الزامی است.";
      errors.push("نام کودک را وارد کنید.");
    }
    if (!form.last_name.trim()) {
      validationErrors.last_name = "نام خانوادگی کودک الزامی است.";
      errors.push("نام خانوادگی کودک را وارد کنید.");
    }
    if (!form.national_code.trim()) {
      validationErrors.national_code = "کد ملی الزامی است.";
      errors.push("کد ملی کودک ضروری است.");
    }

    if (!form.birth_date) {
      validationErrors.birth_date = "تاریخ تولد الزامی است.";
      errors.push("تاریخ تولد کودک ضروری است.");
    }
    if (!form.parent_first_name.trim()) {
      validationErrors.parent_first_name = "نام پدر الزامی است.";
      errors.push("نام پدر الزامی است.");
    }
    if (!form.parent_last_name.trim()) {
      validationErrors.parent_last_name = "نام خانوادگی پدر الزامی است.";
      errors.push("نام خانوادگی پدر الزامی است.");
    }
    if (!form.parent_mobile.trim()) {
      validationErrors.parent_mobile = "شماره موبایل الزامی است.";
      errors.push("شماره موبایل پدر الزامی است.");
    }
    if (!form.parent_password.trim()) {
      validationErrors.parent_password = "رمز عبور الزامی است.";
      errors.push("رمز عبور والد الزامی است.");
    } else if (form.parent_password.trim().length < 6) {
      validationErrors.parent_password = "حداقل ۶ کاراکتر.";
      errors.push("رمز عبور والد باید حداقل ۶ کاراکتر باشد.");
    }
    if (form.class_id == null || Number.isNaN(Number(form.class_id))) {
      validationErrors.class_id = "کلاس را انتخاب کنید.";
      errors.push("یک کلاس معتبر انتخاب کنید.");
    }
  }

  if (showInfoSection.value) {
    if (!form.gender) {
      validationErrors.gender = "جنسیت الزامی است.";
      errors.push("جنسیت کودک مشخص شود.");
    }
    if (!form.student_id) {
      validationErrors.student_id = "شناسه دانش‌آموز موجود نیست.";
      errors.push("شناسه دانش‌آموز الزامی است.");
    }
    if (!form.latitude || !form.longitude) {
      validationErrors.coordinates = "مختصات جغرافیایی الزامی است.";
      errors.push("مختصات جغرافیایی الزامی است.");
    }
  }

  if (showMedicalSection.value) {
    if (!form.height) {
      validationErrors.height = "قد الزامی است.";
      errors.push("قد کودک الزامی است.");
    }
    if (!form.weight) {
      validationErrors.weight = "وزن الزامی است.";
      errors.push("وزن کودک الزامی است.");
    }
    if (!form.blood_type) {
      validationErrors.blood_type = "گروه خونی الزامی است.";
      errors.push("گروه خونی کودک الزامی است.");
    }
    if (!form.student_id) {
      validationErrors.student_id = "شناسه دانش‌آموز موجود نیست.";
      errors.push("شناسه دانش‌آموز الزامی است.");
    }
  }

  if (showDrugSection.value) {
    if (!drugForm.drug_name.trim()) {
      validationErrors.drug_name = "نام دارو الزامی است.";
      errors.push("نام دارو الزامی است.");
    }
    if (!drugForm.instructions.trim()) {
      validationErrors.instructions = "دستور مصرف الزامی است.";
      errors.push("دستور مصرف الزامی است.");
    }
    if (!drugForm.time.trim()) {
      validationErrors.time = "زمان مصرف الزامی است.";
      errors.push("زمان مصرف الزامی است.");
    }
    if (!drugForm.days.trim()) {
      validationErrors.days = "روزهای مصرف الزامی است.";
      errors.push("روزهای مصرف الزامی است.");
    }
    if (!drugForm.student_id) {
      validationErrors.student_id = "شناسه دانش‌آموز موجود نیست.";
      errors.push("شناسه دانش‌آموز الزامی است.");
    }
  }

  errorMessage.value = errors.join(" ");
  return errors.length === 0;
}

const emits = defineEmits(["edit"]);
// ارسال فرم
async function handleSubmit() {
  if (submitLoading.value) return;
  if (!validate()) return;

  try {
    submitLoading.value = true;
    errorMessage.value = "";

    // فشرده‌سازی تصاویر
    let payload = { ...form };
    if (payload.student_avatar && payload.student_avatar instanceof File) {
      payload.student_avatar = await compressImage(payload.student_avatar);
    }
    if (payload.parent_avatar && payload.parent_avatar instanceof File) {
      payload.parent_avatar = await compressImage(payload.parent_avatar);
    }
    let res = null;

    if (isCreate.value) {
      // ثبت دانش‌آموز جدید
      // birth_date از قبل به صورت YYYY-MM-DD است
      res = await managerStudentsApi.create(payload);
    } else {
      // ویرایش بر اساس بخش
      switch (section.value) {
        case "identity":
          // در ویرایش identity هم birth_date باید ارسال شود اگر تغییر کرده
          res = await managerStudentsApi.update(form.student_id, payload);
          break;
        case "info":
          res = await managerStudentsApi.saveInfo(payload);
          break;
        case "medical":
          res = await managerStudentsApi.saveMedicalInfo(payload);
          break;
        case "drug":
          if (drugForm.id) {
            res = await managerStudentsApi.updateDrug(drugForm.id, drugForm);
          } else {
            res = await managerStudentsApi.createDrug(drugForm);
          }
          break;
      }
    }
    console.log("end modal", res);
    emits('edit', res)
    store.closeModal();

  } catch (err) {
    if (err.response?.data?.errors) {
      let errs = err.response.data.errors;
      let erros = "";
      for (const key in errs) {
        erros += errs[key].join(" - ");
        erros += " ";
      }
      errorMessage.value = erros;
    } else {

      errorMessage.value =
        err?.response?.data?.message ||
        err?.response?.data?.errors ||
        err?.message ||
        "خطا در ذخیره‌سازی اطلاعات رخ داده است.";
    }
  } finally {
    submitLoading.value = false;
  }
}
// کامپوننت FormInput (بدون بخش datepicker، چون تاریخ مستقیماً با input date پیاده شده)
const FormInput = {
  props: {
    modelValue: { type: [String, Number], default: "" },
    label: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    type: { type: String, default: "text" },
    options: { type: Array, default: () => [] },
    required: { type: Boolean, default: false },
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    function onInput(event) {
      emit("update:modelValue", event.target.value);
    }

    return () => {
      // رندر select
      if (props.type === "select") {
        return h("div", { class: "flex flex-col gap-1" }, [
          h("div", { class: "flex items-center justify-between" }, [
            h("label", { class: "text-xs text-gray-600" }, [
              props.label || "",
              props.required
                ? h("span", { class: "text-red-500 ml-1" }, "*")
                : null,
            ]),
            props.placeholder
              ? h(
                "span",
                { class: "text-[11px] text-gray-400" },
                props.placeholder,
              )
              : null,
          ]),
          h(
            "select",
            {
              value: props.modelValue,
              onChange: onInput,
              class:
                "h-10 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70 bg-white",
              required: props.required,
            },
            [
              !props.modelValue
                ? h("option", { value: "", disabled: true }, "انتخاب کنید")
                : null,
              ...props.options.map((opt) =>
                h("option", { value: opt.value }, opt.label),
              ),
            ],
          ),
        ]);
      }

      // رندر input معمولی (text, number, password)
      return h("div", { class: "flex flex-col gap-1" }, [
        h("div", { class: "flex items-center justify-between" }, [
          h("label", { class: "text-xs tex-gray-600" }, [
            props.label || "",
            props.required
              ? h("span", { class: "text-red-500 ml-1" }, "*")
              : null,
          ]),
          props.placeholder
            ? h(
              "span",
              { class: "text-[11px] text-gray-400" },
              props.placeholder,
            )
            : null,
        ]),
        h("input", {
          value: props.modelValue,
          onInput,
          type: props.type,
          class:
            "h-10 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400/70",
          required: props.required,
          // برای ورودی عددی (step) اگر لازم باشد
          ...(props.type === "number" && props.step
            ? { step: props.step }
            : {}),
        }),
      ]);
    };
  },
};
</script>
