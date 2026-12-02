<!-- src/components/landing/ComparisonSection.vue -->
<template>
  <!-- Comparison Section (نیوکیدز در یک نگاه) -->
  <section class="bg-[#FFF4DD] py-16 md:py-20 px-4">
    <div class="container mx-auto">
      <h2
        class="text-2xl md:text-4xl font-extrabold text-[#6F5600] text-center mb-4"
      >
        نیوکیدز در یک نگاه
      </h2>

      <p
        class="text-center text-base md:text-xl text-[#7B7B72] font-medium mb-10 md:mb-14"
      >
        تفاوت کلیدی نیوکیدز با مهدکودک‌های سنتی
      </p>

      <div
        class="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto"
      >
        <!-- NewKids Column -->
        <article class="overflow-hidden rounded-xl shadow-sm bg-[#FFE7A8]">
          <header
            class="h-20 md:h-24 flex items-center justify-center border-b bg-[#FBC43B] border-[#FBC43B]"
          >
            <h3 class="text-2xl md:text-3xl font-extrabold text-black">
              نیوکیدز
            </h3>
          </header>

          <div class="px-6 sm:px-10 md:px-12 py-8 md:py-10">
            <ul class="space-y-7 md:space-y-9">
              <li
                v-for="(item, index) in newKidsItems"
                :key="index"
                class="grid grid-cols-[1fr_auto] items-center gap-4 md:gap-8 text-right"
              >
                <p
                  class="text-sm sm:text-base md:text-lg font-bold leading-8 text-[#1F1F1F]"
                >
                  {{ item }}
                </p>

                <span
                  class="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full shrink-0 text-[#50B878]"
                >
                  <!-- آیکون موفقیت (Success) -->
                  <img :src="successIcon" />
                </span>
              </li>
            </ul>
          </div>
        </article>

        <!-- Traditional Column -->
        <article
          class="overflow-hidden rounded-xl shadow-sm bg-[#DCD8C4] border border-[#303030]"
        >
          <header
            class="h-20 md:h-24 flex items-center justify-center border-b bg-[#DDD9C5] border-[#303030]"
          >
            <h3 class="text-2xl md:text-3xl font-extrabold text-black">
              مهد کودک سنتی
            </h3>
          </header>

          <div class="px-6 sm:px-10 md:px-12 py-8 md:py-10">
            <ul class="space-y-7 md:space-y-9">
              <li
                v-for="(item, index) in traditionalItems"
                :key="index"
                class="grid grid-cols-[1fr_auto] items-center gap-4 md:gap-8 text-right"
              >
                <p
                  class="text-sm sm:text-base md:text-lg font-bold leading-8 text-[#1F1F1F]"
                >
                  {{ item }}
                </p>

                <span
                  class="flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full shrink-0 text-[#EF3340]"
                >
                  <!-- آیکون بستن / ناموفق (Close) -->
                  <img
                    :src="closeIcon"
                    alt="Close"
                  />
                </span>
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import successIcon from "@/assets/landing/success.svg?url";
import closeIcon from "@/assets/landing/close.svg?url";

const newKidsItems = [
  "کودک کاملاً دیده می‌شود.",
  "تمرکز روی رشد همه‌جانبه و آگاهی است.",
  "سیستم برای شکوفایی کودک طراحی می‌شود.",
  "بازی زبان طبیعی و اصلی رشد است.",
  "والد بخشی از مسیر آگاهی کودک است.",
];

const traditionalItems = [
  "کودک وارد برنامه‌ای از پیش تعریف‌شده می‌شود.",
  "تمرکز اصلی روی آموزش سنتی است.",
  "کودک باید با سیستم هماهنگ شود (کنترل).",
  "بازی گاهی وقت اضافه است.",
  "والد بیرون از فرآیند رشد است.",
];
</script>
