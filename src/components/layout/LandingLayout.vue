<!-- src/layouts/LandingLayout.vue -->
<template>
  <div class="min-h-screen bg-white" dir="rtl">
    <LandingHeader 
      :is-scrolled="isScrolled" 
      @open-consultation="scrollToConsultation" 
    />

    <!-- اینجا محتوای index.vue یا about.vue قرار می‌گیرد -->
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>

    <ConsultationBar ref="consultationForm" />
    <LandingFooter />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import LandingHeader from "@/components/landing/LandingHeader.vue"
import LandingFooter from "@/components/landing/LandingFooter.vue"
import ConsultationBar from "@/components/landing/ConsultationBar.vue"
import { useLandingScroll } from "@/composables/useLandingScroll"

const { isScrolled } = useLandingScroll()
const consultationForm = ref(null)

const scrollToConsultation = () => {
  if (consultationForm.value?.$el) {
    consultationForm.value.$el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
