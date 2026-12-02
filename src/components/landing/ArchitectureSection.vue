<template>
  <section
    id="architecture"
    class="relative overflow-hidden bg-[#FFF3D8] py-10 md:py-20 -top-10"
  >
    <div class="container relative z-10 mx-auto px-4 md:px-0">
      <div class="mx-auto mb-9 max-w-3xl text-center">
        <h2 class="mb-3 text-2xl font-bold text-[#735200] md:text-3xl">
          معماری شکوفایی در نظریه کودک آگاه
        </h2>

        <p
          class="mx-auto max-w-4xl text-base leading-7 text-[#8B7A58] md:text-xl"
        >
          تربیت در نیوکیدز یک «پروژه» برای تغییر دادن کودک نیست؛ بلکه فراهم کردن
          بستری علمی برای محافظت از آگاهی طبیعی اوست.
        </p>
      </div>

      <!-- Tabs -->
      <div
        class="mx-auto mb-10 flex w-full max-w-[760px] flex-wrap items-center justify-center gap-2 rounded-3xl md:rounded-full bg-white/95 p-2"
      >
        <button
          v-for="tab in architectureTabs"
          :key="tab.id"
          type="button"
          @click="activeArchitectureTab = tab.id"
          class="rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 md:px-5 md:py-3"
          :class="
            activeArchitectureTab === tab.id
              ? 'bg-[#F5A623] text-white shadow-[0_6px_16px_rgba(245,166,35,0.28)]'
              : 'bg-transparent text-[#6F6F6F] hover:bg-[#FFF4D7] hover:text-[#735200] '
          "
        >
          {{ tab.title }}
        </button>
      </div>

      <!-- Content Card -->
      <div class="ml-0 mr-0 md:ml-36 rounded-2xl bg-white p-5 md:p-6">
        <div class="grid items-center gap-6 md:grid-cols-[3fr_2.6fr] md:gap-10">
          <!-- Text -->
          <div class="text-right order-2 md:order-1">
            <p
              class="mb-6 max-w-[560px] text-sm font-bold leading-8 text-[#171717] md:text-base md:leading-10"
            >
              {{ activeArchitecture.description }}
            </p>

            <div
              class="grid grid-cols-2 gap-x-4 gap-y-3 text-xs text-[#5F6368] md:grid-cols-4 md:gap-x-9 md:text-sm"
            >
              <div
                v-for="item in activeArchitecture.items"
                :key="item"
                class="flex items-center gap-2 whitespace-nowrap"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-[#5F6368]"></span>
                <span>{{ item }}</span>
              </div>
            </div>
          </div>

          <!-- Image -->
          <div class="order-1 md:order-2">
            <div
              class="relative mx-auto h-[200px] w-full overflow-hidden rounded-xl md:rounded-2xl md:-left-40 md:h-[350px] shadow-lg"
            >
              <img
                :src="activeArchitecture.image"
                :alt="activeArchitecture.title"
                class="h-full w-full object-cover transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import kidsHappy from "@/assets/landing/kids-happy.png";
import cart2 from "@/assets/landing/cart2.png";
import cart3 from "@/assets/landing/cart3.png";
import cart4 from "@/assets/landing/cart4.png";
import cart5 from "@/assets/landing/cart5.png";

const activeArchitectureTab = ref("foundation");

const architectureTabs = [
  {
    id: "foundation",
    title: "ویژگی‌های بنیادین",
    image: kidsHappy,
    description:
      "در نیوکیدز ما فقط به مهارت فکر نمی‌کنیم. اول باید «بودن» کودک سالم، امن و آگاه شکل بگیرد. ویژگی‌هایی مانند:",
    items: [
      "عزت نفس",
      "صداقت",
      "حضور",
      "خودآگاهی",
      "شادی",
      "مسئولیت‌پذیری",
      "یگانگی",
      "معنویت / شگفتی",
      "عشق",
      "تاب‌آوری",
      "وفور",
      "پذیرش",
      "همدلی",
      "صلح درونی",
    ],
  },
  {
    id: "skills",
    title: "مهارت‌های آگاهانه",
    image: cart2,
    description:
      "کودک آگاه باید بتواند در جهان واقعی زندگی کند. مهارت‌هایی که به او کمک می‌کنند با چالش‌ها روبرو شود و خود را مدیریت کند:",
    items: [
      "ذهن آگاهی",
      "خودتنظیمی هیجانی",
      "ارتباط موثر",
      "خلاقیت",
      "تفکر سیستمی",
      "پشتکار",
      "خود یادگیرندگی",
      "حل تعارض",
      "مدیریت منابع",
    ],
  },
  {
    id: "experiences",
    title: "تجربه‌های تربیتی",
    image: cart3,
    description:
      "کودک با نصیحت رشد نمی‌کند؛ با تجربه رشد می‌کند. بازی، دوستی، تعارض، تصمیم‌گیری، طبیعت، ساختن و شکست خوردن، همه بخشی از تربیت آگاهانه در نیوکیدز هستند.",
    items: [],
  },
  {
    id: "environment",
    title: "محیط مربی خاموش",
    image: cart4,
    description:
      "محیط یک مربی خاموش است. نور، رنگ، صدا، چیدمان، ریتم روز، طبیعت، وسایل بازی و حتی نحوه حرکت کودک در فضا، همگی بخشی از معماری رشد او در نیوکیدز هستند.",
    items: [],
  },
  {
    id: "presence",
    title: "حضور آگاهانه",
    image: cart5,
    description:
      "مربی و والد، مجسمه‌ساز نیستند؛ باغبان‌اند. کودک را نمی‌تراشند؛ بلکه شرایط شکوفایی و امنیت او را فراهم می‌کنند تا کیفیت حضور بزرگسال، رشد کودک را تضمین کند.",
    items: [],
  },
];

const activeArchitecture = computed(() => {
  return (
    architectureTabs.find((tab) => tab.id === activeArchitectureTab.value) ||
    architectureTabs[0]
  );
});
</script>
