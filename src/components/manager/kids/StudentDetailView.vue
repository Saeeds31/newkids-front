<!-- src/components/manager/kids/StudentDetailView.vue -->
<template>
  <div class="space-y-6 border-2 border-gray-300 rounded-2xl p-4">
    <!-- دکمه بازگشت -->
    <div class="flex justify-between flex-col-reverse fmd:flex-row items-center px-4 border-b-2 border-gray-400">
      <div class="flex items-center gap-3 py-5">
        <div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-500">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 class="text-xl font-black text-gray-900">اطلاعات کودک</h2>
      </div>
      <button type="button"
        class="inline-flex items-center gap-2 px-6 h-10 rounded-full bg-amber-400 text-gray-900 text-sm font-bold shadow-sm hover:bg-amber-500 transition"
        @click="$emit('back')">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
        بازگشت
      </button>
    </div>

    <!-- کارت اصلی اطلاعات -->
    <div class="bg-white rounded-[2rem]">
      <!-- ۱. اطلاعات اصلی -->
      <DetailSection title="اطلاعات اصلی" section-key="identity" @edit="handleEdit">
        <div class="flex flex-col lg:flex-row lg:items-start gap-6">
          <div class="flex-1 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6">
            <DetailItem label="نام">{{ safeKid.first_name || "-" }}</DetailItem>
            <DetailItem label="نام خانوادگی">{{ safeKid.last_name || "-" }}</DetailItem>
            <DetailItem label="کدملی">{{ safeKid.national_code || "-" }}</DetailItem>
            <DetailItem label="تاریخ تولد">{{ safeKid.birth_date ? new Date(safeKid.birth_date).toLocaleDateString('fa') :
              "-" }}</DetailItem>
            <DetailItem label="کلاس">{{ safeKid.class?.name || safeKid.class_id || "-" }}</DetailItem>
            <DetailItem label="نام والد">{{ safeKid.parent?.first_name || "-" }}</DetailItem>
            <DetailItem label="نام خانوادگی والد">{{ safeKid.parent?.last_name || "-" }}</DetailItem>
            <DetailItem label="موبایل والد">{{ safeKid.parent?.mobile || "-" }}</DetailItem>
          </div>
          <div class="w-28 h-28 rounded-full border-[4px] border-amber-300 overflow-hidden mx-auto lg:mx-0 shrink-0">
            <img v-if="safeKid.avatar" :src="resolveImageUrl(safeKid.avatar)" alt="Avatar"
              class="w-full h-full object-cover" />
            <div v-else class="w-full h-full bg-gray-100 flex items-center justify-center text-3xl">
              👶
            </div>
          </div>
        </div>
      </DetailSection>

      <!-- ۲. اطلاعات تکمیلی -->
      <DetailSection title="اطلاعات تکمیلی" section-key="info" @edit="handleEdit">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 mb-4">
          <DetailItem label="نام مستعار">{{ safeKid.info?.nickname || "-" }}</DetailItem>
          <DetailItem label="جنسیت">{{ safeKid.info?.gender === 'male' ? 'پسر' : 'دختر' }}</DetailItem>
          <DetailItem label="محل تولد">{{ safeKid.info?.place_of_birth || "-" }}</DetailItem>
          <DetailItem label="نام پدر">{{ safeKid.info?.father_name || "-" }}</DetailItem>
          <DetailItem label="تلفن پدر">{{ safeKid.info?.father_phone || "-" }}</DetailItem>
          <DetailItem label="شغل پدر">{{ safeKid.info?.father_job_name || "-" }}</DetailItem>
          <DetailItem label="تحصیلات پدر">{{ safeKid.info?.father_education || "-" }}</DetailItem>
          <DetailItem label="نام مادر">{{ safeKid.info?.mother_name || "-" }}</DetailItem>
          <DetailItem label="تلفن مادر">{{ safeKid.info?.mother_phone || "-" }}</DetailItem>
          <DetailItem label="شغل مادر">{{ safeKid.info?.mother_job_name || "-" }}</DetailItem>
          <DetailItem label="تحصیلات مادر">{{ safeKid.info?.mother_education || "-" }}</DetailItem>
          <DetailItem label="تعداد خواهر/برادر">{{ safeKid.info?.number_of_siblings || "-" }}</DetailItem>
          <DetailItem label="ترتیب تولد">{{ safeKid.info?.birth_order_of_the_child || "-" }}</DetailItem>
          <DetailItem label="آدرس" class="col-span-2">{{ safeKid.info?.address || "-" }}</DetailItem>
        </div>

        <!-- مختصات جغرافیایی -->
        <div class="grid grid-cols-2 gap-x-6 gap-y-6">
          <DetailItem label="عرض جغرافیایی">{{ safeKid.info?.latitude || "-" }}</DetailItem>
          <DetailItem label="طول جغرافیایی">{{ safeKid.info?.longitude || "-" }}</DetailItem>
        </div>

        <!-- نقشه مکان -->
        <div class="mt-6 h-40 rounded-2xl border border-gray-200 overflow-hidden bg-gray-50 relative">
          <div v-if="safeKid.info?.latitude && safeKid.info?.longitude"
            class="absolute inset-0 flex items-center justify-center font-bold text-gray-400 bg-gray-100">
            <div id="office-map" class="w-full h-48 rounded-xl overflow-hidden border border-gray-200">
            </div>
          </div>
          <div v-else class="absolute inset-0 flex items-center justify-center font-bold text-gray-400 bg-gray-100">
            نقشه مکان (مختصات ثبت نشده)
          </div>
        </div>
      </DetailSection>

      <!-- ۳. اطلاعات سلامت و پزشکی -->
      <DetailSection title="اطلاعات سلامت و پزشکی" section-key="medical" @edit="handleEdit">
        <!-- سلامت عمومی -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 mb-6">
          <DetailItem label="قد">{{ safeKid.medical_information?.height ? safeKid.medical_information.height +
            "سانتی‌متر" : " - " }}</DetailItem>
          <DetailItem label="وزن">{{ safeKid.medical_information?.weight ? safeKid.medical_information.weight +
            "کیلوگرم"
            : " - " }}</DetailItem>
          <DetailItem label="گروه خونی">{{ safeKid.medical_information?.blood_type || "-" }}</DetailItem>
          <DetailItem label="شماره اضطراری">{{ safeKid.medical_information?.emergency_phone || "-" }}</DetailItem>

        </div>

        <!-- بیماری‌ها -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 mb-6">
          <DetailItem label="بیماری خاص">{{ safeKid.medical_information?.special_disease || "-" }}</DetailItem>
          <DetailItem label="آلرژی غذایی">{{ safeKid.medical_information?.food_allergy || "-" }}</DetailItem>
          <DetailItem label="آلرژی دارویی">{{ safeKid.medical_information?.drug_allergy || "-" }}</DetailItem>
          <DetailItem label="حساسیت پوستی">{{ safeKid.medical_information?.skin_sensitivity || "-" }}</DetailItem>
        </div>
        <!-- وضعیت خواب -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 mb-6">
          <DetailItem label="ساعت خواب">{{ safeKid.medical_information?.sleep_time || "-" }}</DetailItem>
          <DetailItem label="کیفیت خواب">{{ safeKid.medical_information?.sleep_quality || "-" }}</DetailItem>
          <DetailItem label="غذاهای مورد علاقه">{{ safeKid.medical_information?.favorite_food || "-" }}</DetailItem>
          <DetailItem label="غذاهای نامورد علاقه">{{ safeKid.medical_information?.unfavorite_food || "-" }}
          </DetailItem>
        </div>
        <!-- فوریت‌های پزشکی -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-6 mb-6">
          <DetailItem label="پزشک کودک">{{ safeKid.medical_information?.doctor_name || "-" }}</DetailItem>
          <DetailItem label="شماره پزشک">{{ safeKid.medical_information?.doctor_phone || "-" }}</DetailItem>
        </div>
      </DetailSection>

      <!-- ۴. داروها -->
      <DetailSection title="داروهای مصرفی" section-key="drug" @edit="handleEdit">
        <div v-if="!safeKid.medication || safeKid.medication.length === 0" class="text-center py-4 text-gray-500">
          دارویی ثبت نشده است.
        </div>
        <div v-else class="space-y-4">
          <div v-for="drug in safeKid.medication" :key="drug.id" class="border border-gray-200 rounded-xl p-4">
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-gray-800">{{ drug.drug_name }}</h4>
              <div class="flex gap-2">
                <!-- <button @click="editDrug(drug)" class="text-xs text-cyan-600 hover:text-cyan-700">
                  ویرایش
                </button> -->
                <button @click="deleteDrug(drug.id)" class="text-xs text-red-600 hover:text-red-700">
                  حذف
                </button>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4 text-sm">
              <DetailItem label="دستور مصرف">{{ drug.instructions }}</DetailItem>
              <DetailItem label="زمان مصرف">{{ drug.time }}</DetailItem>
              <DetailItem label="روزهای مصرف">{{ drug.days }}</DetailItem>
            </div>
          </div>
        </div>
      </DetailSection>
    </div>
  </div>
</template>

<script setup>
import { computed, h, ref, onMounted, watch, nextTick } from "vue";
import { managerStudentsApi } from "@/api/manager/students.api";
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

const defaultKid = () => ({
  id: null,
  first_name: "",
  last_name: "",
  national_code: "",
  class_id: null,
  birth_date: "",
  student_avatar: "",
  parent_first_name: "",
  parent_last_name: "",
  parent_mobile: "",
  gender: "",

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
});

const props = defineProps({
  kid: { type: Object, default: () => null },
});

const emit = defineEmits(["back", "edit"]);

const safeKid = computed(() => ({ ...defaultKid(), ...(props.kid || {}) }));
const drugs = ref([]);

async function loadDrugs() {
  if (!safeKid.value.id) return;
  try {
    const data = await managerStudentsApi.getDrugs(safeKid.value.id);
    drugs.value = Array.isArray(data) ? data : data?.data || [];
  } catch (error) {
    console.error("Error loading drugs:", error);
    drugs.value = [];
  }
}

onMounted(() => {
  if (safeKid.value.info) {
    initOfficeMap()
  }
  if (safeKid.value.id) {
    loadDrugs();
  }
});

function handleEdit(sectionKey) {
  console.log("incomp", safeKid.value, sectionKey);

  emit("edit", safeKid.value, sectionKey);
}

async function editDrug(drug) {
  emit("edit", safeKid.value, "drug", drug);
}
watch(() => safeKid.value, () => {
  initOfficeMap()
})

let map = computed(() => {
  if (!safeKid.value.info) return null
  return {
    lat:
      safeKid.value.info.latitude,
    lng:
      safeKid.value.info.longitude
  }
})
async function initOfficeMap() {
  await nextTick()
  console.log(safeKid.value);

  if (!map.value) return;
  console.log(map);

  const mapContainer = document.getElementById('office-map')
  if (!mapContainer) return

  try {
    const L = (await import('leaflet')).default
    await import('leaflet/dist/leaflet.css')

    const map = L.map('office-map').setView([map.value.lat, map.value.lng], 16)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map)

    // نشانگر با آیکون سفارشی
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `<div class="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -32]
    })

    L.marker([OFFICE_COORDINATES.lat, OFFICE_COORDINATES.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(`
                <div class="text-center">
                    <strong class="text-primary-900">آدرس محل زندگی</strong><br>
                </div>
            `)
      .openPopup()

    // تنظیم سایز نقشه بعد از لود کامل
    setTimeout(() => {
      map.invalidateSize()
    }, 100)

  } catch (error) {
    console.error('خطا در بارگذاری نقشه:', error)
  }
}

async function deleteDrug(drugId) {
  if (!confirm("آیا از حذف این دارو اطمینان دارید؟")) return;
  try {
    let res = await managerStudentsApi.deleteDrug(drugId);
    emit("editData", res);


  } catch (error) {
    console.error("Error deleting drug:", error);
    alert("خطا در حذف دارو");
  }
}

// کامپوننت DetailSection
const DetailSection = {
  props: {
    title: { type: String, required: true },
    sectionKey: { type: String, required: true },
  },
  emits: ["edit"],
  setup(props, { slots, emit }) {
    return () =>
      h("section", { class: "mb-10 last:mb-0" }, [
        h("div", { class: "flex items-center justify-between mb-6 flex-col md:flex-row gap-2" }, [
          h(
            "div",
            {
              class:
                "bg-amber-400 px-5 py-2 rounded-xl text-sm font-bold text-gray-900 shadow-sm",
            },
            props.title,
          ),
          h(
            "button",
            {
              type: "button",
              class:
                "flex items-center gap-1.5 px-4 h-9 rounded-full border border-cyan-200 text-xs font-bold text-cyan-700 hover:bg-cyan-50 transition",
              onClick: () => emit("edit", props.sectionKey),
            },
            [
              h("svg", {
                class: "w-4 h-4",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                innerHTML:
                  '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />',
              }),
              "ویرایش اطلاعات",
            ],
          ),
        ]),
        slots.default ? slots.default() : null,
      ]);
  },
};

// کامپوننت DetailItem
const DetailItem = {
  props: {
    label: { type: String, required: true },
    class: { type: String, default: "" },
  },
  setup(props, { slots }) {
    return () =>
      h("div", { class: `flex items-center gap-2 text-[13px] ${props.class}` }, [
        h(
          "span",
          { class: "text-gray-500 font-medium whitespace-nowrap" },
          props.label + ":",
        ),
        h(
          "span",
          { class: "font-bold text-gray-800 truncate" },
          slots.default ? slots.default() : null,
        ),
      ]);
  },
};
</script>
<style>
#office-map {
  background-color: #e8f0fe;
  min-height: 192px;
}

/* استایل نشانگر سفارشی */
:deep(.custom-marker) {
  background: none !important;
  border: none !important;
}

/* ریسپانسیو برای موبایل */
@media (max-width: 640px) {
  #office-map {
    height: 160px !important;
  }
}
</style>