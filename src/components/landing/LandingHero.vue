<template>
  <section id="home" class="container mx-auto pt-[5%]">
    <div class="grid md:grid-cols-2 gap-8 items-center">
      <div class="text-center md:text-right">
        <h1 class="text-2xl md:text-4xl font-bold text-[#735200] leading-snug md:leading-relaxed mb-4">
          نیوکیدز؛ اولین مهدکودک نسل پنجم نیوهیومنی با رویکرد کودک آگاه
        </h1>
        <p class="text-gray-600 text-base md:text-xl mb-6 leading-relaxed">
          شاید وقت آن رسیده باشد کودک را از نو ببینیم. کودک، پروژه تربیتی ما نیست.
        </p>
        <button class="bg-[#F5A623] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#E09615] transition">
          درباره ما
        </button>
        <div class="hidden mt-8 md:flex relative justify-end md:right-[5%] bottom-11">
          <!-- <img :src="drSvg" alt="دکتر احسان امیریان" /> -->
        </div>
      </div>
      <div class="flex justify-center md:justify-end bottom-0">
        <img :src="heroKids" alt="کودکان" class="relative z-10 max-w-full h-auto" />
      </div>
      <!-- <div class="mt-8 md:hidden relative justify-end md:right-56 bottom-11">
        <img :src="drSvg" alt="دکتر احسان امیریان" />
      </div> -->
    </div>
  </section>
</template>

<script setup>
import drSvg from "@/assets/landing/doctor-ehsan.svg?url";
import heroKids from "@/assets/landing/hero-kids.svg?url";
</script>
