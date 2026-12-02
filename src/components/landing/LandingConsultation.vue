<template>
  <section class="relative bg-gradient-to-t from-[#fbe59e] via-[#fdc63b] to-[#f7b84c] py-8 max-md:px-4">
    <form id="counselingForm" @submit.prevent="handleSubmit"
      class="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-4 text-right w-full lg:w-auto justify-center lg:justify-start">
        <img :src="supportSvg" alt="پشتیبانی" class="w-16" />
        <div class="text-[#5F4300]">
          <h3 class="font-black text-lg md:text-xl leading-9">برای آینده فرزندتان اولین قدم را بردارید.</h3>
          <p class="text-xs md:text-sm opacity-90 mt-1">همین حالا مشاوره رایگان خود را رزرو کنید.</p>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row items-start justify-center gap-4 w-full lg:w-auto">
        <div class="w-full sm:w-56 flex flex-col gap-1 text-right">
          <label class="text-xs font-bold text-[#5F4300] mr-1">نام و نام خانوادگی</label>
          <input v-model="form.name" type="text" placeholder="مثال: علی رضایی" :disabled="loading" 
            :class="['w-full px-4 py-2.5 rounded-lg text-sm bg-white border outline-none transition-all', errors.name ? 'border-red-500' : 'border-transparent focus:border-[#735200]']" />
          <p v-if="errors.name" class="text-[10px] text-red-700 font-bold">{{ errors.name }}</p>
        </div>

        <div class="w-full sm:w-56 flex flex-col gap-1 text-right">
          <label class="text-xs font-bold text-[#5F4300] mr-1">شماره تماس</label>
          <input v-model="form.phone" type="tel" placeholder="09111701708" dir="ltr" :disabled="loading"
            :class="['w-full px-4 py-2.5 rounded-lg text-sm bg-white border outline-none transition-all text-left', errors.phone ? 'border-red-500' : 'border-transparent focus:border-[#735200]']" />
          <p v-if="errors.phone" class="text-[10px] text-red-700 font-bold">{{ errors.phone }}</p>
        </div>

        <button :disabled="loading" type="submit"
          class="w-full sm:w-auto bg-black text-white px-8 py-2.5 rounded-lg text-sm font-bold hover:bg-gray-900 active:scale-95 transition-all shadow-md sm:mt-5 h-[42px] flex items-center justify-center gap-2">
          <span v-if="loading" class="animate-spin border-2 border-white border-t-transparent rounded-full h-4 w-4"></span>
          <span>{{ loading ? "در حال ارسال..." : "ارسال" }}</span>
        </button>
      </div>
    </form>
  </section>
</template>

<script setup>
import supportSvg from "@/assets/landing/support.svg?url"
defineProps(['form', 'errors', 'loading']);
const emit = defineEmits(['submit']);
const handleSubmit = () => emit('submit');
</script>
