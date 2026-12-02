<!-- src/components/landing/LandingHeader.vue -->
<template>
  <header :class="[
    'sticky top-0 z-50 w-full overflow-hidden transition-all duration-300',
    isScrolled ? 'h-16 md:h-24 backdrop-blur-sm' : 'h-20 md:h-32',
  ]">
    <!-- Background Layer -->
    <div class="absolute inset-0 -z-10 w-full h-full">
      <img :src="headerBg" class="w-full h-full object-cover" alt="header background" />
      <div :class="['absolute inset-0 transition-all duration-300', isScrolled ? 'bg-white/55' : 'bg-white/25']" />
    </div>

    <div class="container mx-auto h-full px-4 pb-4 flex items-center justify-between relative">
      <!-- Logo -->
      <div class="flex items-center gap-2">
        <router-link to="/" class="flex-shrink-0">
          <img :src="logoUrl" alt="نیوکیدز"
            :class="['object-contain transition-all duration-300', isScrolled ? 'h-10 md:h-16' : 'h-12 md:h-20']" />
        </router-link>
      </div>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex gap-2 md:gap-6 text-sm md:text-base items-center">
        <router-link v-for="item in navItems" :key="item.path" :to="item.path"
          class="transition-all duration-200 font-medium text-[#735200] hover:text-[#F5A623]"
          :class="[$route.path === item.path ? 'text-[#735200] font-semibold' : '']">
          {{ item.label }}
        </router-link>
      </nav>

      <!-- Desktop Buttons -->
      <div class="hidden md:flex items-center gap-3">
        <router-link to="/login"
          class="bg-transparent text-[#f5a623] px-3 md:px-6 py-2 rounded-lg text-xs border border-[#f5a623] md:text-base font-medium hover:bg-[#E09615] hover:text-white transition whitespace-nowrap">
          ورود به پنل
        </router-link>
        <button
          class="bg-[#F5A623] text-white px-3 md:px-6 py-2 rounded-lg text-xs md:text-base font-medium hover:bg-[#E09615] transition whitespace-nowrap"
          @click="handleConsultationClick">
          درخواست مشاوره
        </button>
      </div>

      <!-- Mobile: Hamburger Button -->
      <button @click="toggleMenu"
        class="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-white/20 transition-colors z-50"
        :class="isMenuOpen ? 'bg-white/20' : ''">
        <span class="block w-6 h-0.5 bg-[#735200] transition-all duration-300 rounded-full"
          :class="isMenuOpen ? 'rotate-45 translate-y-2' : ''" />
        <span class="block w-6 h-0.5 bg-[#735200] transition-all duration-300 rounded-full"
          :class="isMenuOpen ? 'opacity-0' : ''" />
        <span class="block w-6 h-0.5 bg-[#735200] transition-all duration-300 rounded-full"
          :class="isMenuOpen ? '-rotate-45 -translate-y-2' : ''" />
      </button>

      <!-- Mobile Menu Overlay -->
      <div v-if="isMenuOpen" @click="closeMenu" class="fixed inset-0 bg-black/40 z-40 md:hidden" />

      <!-- Mobile Menu -->
      <div
        class="fixed top-0 left-0 w-72 h-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden"
        :class="isMenuOpen ? 'translate-x-0' : '-translate-x-full'">
        <!-- Mobile Menu Header -->
        <div class="flex items-center justify-between p-4 border-b border-gray-100">
          <router-link to="/" @click="closeMenu">
            <img :src="logoUrl" alt="نیوکیدز" class="h-12 object-contain" />
          </router-link>
          <button @click="closeMenu" class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Mobile Menu Items -->
        <nav class="flex flex-col p-4 gap-1">
          <router-link v-for="item in navItems" :key="item.path" :to="item.path" @click="closeMenu"
            class="flex items-center px-4 py-3 rounded-lg text-base font-medium text-gray-700 hover:bg-amber-50 hover:text-[#F5A623] transition-colors"
            :class="[$route.path === item.path ? 'bg-amber-50 text-[#F5A623]' : '']">
            <span class="ml-3">{{ item.label }}</span>
            <ChevronLeftIcon class="w-4 h-4 text-gray-400 mr-auto" />
          </router-link>

          <div class="border-t border-gray-100 my-4" />

          <!-- Mobile Action Buttons -->

          <div>
            <router-link to="/login" @click="closeMenu"
              class="flex items-center justify-center px-4 py-3 rounded-lg text-base font-medium border border-[#f5a623] text-[#f5a623] hover:bg-[#f5a623] hover:text-white transition-colors">
              ورود به پنل
            </router-link>

            <button @click="handleMobileConsultation"
              class="flex items-center justify-center px-4 py-3 w-full md:w-max rounded-lg text-base font-medium bg-[#F5A623] text-white hover:bg-[#E09615] transition-colors mt-2">
              درخواست مشاوره
            </button>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import headerBg from '@/assets/landing/header.svg?url'
import logoUrl from '@/assets/icons/login/Logo.png'
import ChevronLeftIcon from '@/assets/icons/chevron-left.svg?component'

const props = defineProps({
  isScrolled: { type: Boolean, default: false }
})

const route = useRoute()
const router = useRouter()
const isMenuOpen = ref(false)

const navItems = [
  { path: '/', label: 'صفحه اصلی' },
  { path: '/about-us', label: 'درباره ما' }
]

const emit = defineEmits(['open-consultation'])

// ============ Methods ============
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  if (isMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

const handleConsultationClick = () => {
  emit('open-consultation')
}

const handleMobileConsultation = () => {
  closeMenu()
  emit('open-consultation')
}

// ============ Keyboard Events ============
const handleKeydown = (e) => {
  if (e.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
  }
}

// ============ Lifecycle ============
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<style scoped>
/* استایل دکمه همبرگر */
.hamburger-line {
  transition: all 0.3s ease-in-out;
}

/* انیمیشن باز شدن منو */
.menu-enter-active,
.menu-leave-active {
  transition: all 0.3s ease-in-out;
}

.menu-enter-from,
.menu-leave-to {
  transform: translateX(-100%);
  opacity: 0;
}

/* Overlay انیمیشن */
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.3s ease;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

/* اسکرول مخفی در موبایل وقتی منو باز است */
@media (max-width: 767px) {
  body.no-scroll {
    overflow: hidden;
  }
}
</style>