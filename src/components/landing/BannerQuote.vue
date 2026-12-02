<template>
  <section class="w-full max-md:py-8 p-4 md:p-12">
    <!-- Mobile -->
    <img
      :src="BannerMobile"
      alt="پیام والدین نیوکیدز"
      class="block w-full h-auto object-contain md:hidden"
    />

    <!-- Desktop -->
    <img
      :src="BannerDesktop"
      alt="پیام والدین نیوکیدز"
      class="hidden w-full h-auto object-contain md:block"
    />
  </section>
</template>

<script setup>
import BannerDesktop from "@/assets/landing/baner.png";
import BannerMobile from "@/assets/landing/banner-mobile.png";
</script>
