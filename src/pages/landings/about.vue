<!-- src/pages/landings/about.vue -->
<template>
  <main class="py-12 md:py-5 container mx-auto px-4">
    <!-- Section 1: About Intro -->
    <div class="flex flex-col lg:flex-row gap-12 items-center mb-24">
      <!-- Right: Text Content -->
      <div class="w-full lg:w-1/2 space-y-6 text-right">
        <h1 class="text-4xl font-bold text-[#735200] mb-8">
          درباره ما | نیوکیدز
        </h1>
        <p class="text-gray-700 leading-9 text-justify">
          نیوکیدز به عنوان اولین مهدکودک نسل پنجمی نیوهیومنی با رویکرد «کودک
          آگاه»، فراتر از یک فضای آموزشی سنتی، یک اکوسیستم همه‌جانبه برای رشد،
          تجربه و شکوفایی است. ما بر این باوریم که کودک پروژه‌ای برای کنترل یا
          موجودی ناقص برای ساخته شدن نیست، بلکه روحی مستقل و حامل آگاهی، احساس و
          استعدادهای بی‌کران است که باید از اصالت او محافظت کرد.
        </p>
        <p class="text-gray-700 leading-9 text-justify">
          در نیوکیدز، با تکیه بر پنج ستون بنیادین و فضاهای منحصربه‌فردی چون
          آزمایشگاه علم (KiLab)، مینی‌پارک طبیعت و کلوپ‌های مهارتی، بستر مناسبی
          را فراهم کرده‌ایم تا کودکان از طریق بازی، تجربه و زندگی دوزبانه، به
          خودشناسی و عزت‌نفس برسند. ما در این مسیر، مربیان و والدین را نه
          مجسمه‌ساز، بلکه باغبانانی می‌دانیم که با حضور آگاهانه خود، شرایطی را
          می‌سازند تا آموزش دوباره مقدس شود و کودک برای ورود هوشمندانه به پهنه
          زندگی آماده گردد.
        </p>
      </div>
      <!-- Left: Images Grid (Matching the image provided) -->
      <div class="w-full lg:w-1/2 gap-4 relative">
        <img :src="child" class="" alt="Child" />
      </div>
    </div>

    <!-- Section 2: Founders -->
    <div class="text-center space-y-4 md:pb-20 mb-8 ">
      <h2 class="text-3xl font-bold text-[#735200]">
        نگاهی به بنیان‌های انسانی نیوکیدز
      </h2>
      <p class="text-gray-500 ">
        کسانی که با باور به اصالت کودک، نسل پنجم مهدکودک‌ها را پایه‌گذاری کردند.
      </p>

      <div class="flex justify-center gap-10 max-md:flex-col-reverse ">
        <!-- Founder Card 1 -->
        <img :src="rahime" class="" />
        <!-- Founder Card 2 -->
        <img :src="ehsan" class="max-md:mt-10" />
      </div>
    </div>
  </main>
</template>

<script setup>
import child from "@/assets/landing/child-meditating.png?url";
import rahime from "@/assets/landing/rahime.svg?url";
import ehsan from "@/assets/landing/ehsan.svg?url";
</script>
