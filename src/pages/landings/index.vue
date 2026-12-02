<!-- src/pages/landings/index.vue -->
<template>
  <div>
    <LandingHero />
    <EcoSystemIntro />
    <WhyNewKids @scroll-to-consultation="scrollToConsultation" />
    <ArchitectureSection />
    <WorldSection />
    <ComparisonSection />
    <BannerQuote />
  </div>
</template>

<script setup>
import LandingHero from "@/components/landing/LandingHero.vue";
import EcoSystemIntro from "@/components/landing/EcoSystemIntro.vue";
import WhyNewKids from "@/components/landing/WhyNewKids.vue";
import ArchitectureSection from "@/components/landing/ArchitectureSection.vue";
import WorldSection from "@/components/landing/WorldSection.vue";
import ComparisonSection from "@/components/landing/ComparisonSection.vue";
import BannerQuote from "@/components/landing/BannerQuote.vue";

const emit = defineEmits(["scroll-to-consultation"]); // اگر WhyNewKids این ایونت را emit می‌کند

// دکمه مشاوره از WhyNewKids را به لای‌اوت ارسال می‌کنیم
const scrollToConsultation = () => {
  emit("scroll-to-consultation");
};
</script>
