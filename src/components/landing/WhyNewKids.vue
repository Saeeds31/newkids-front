<template>
  <section id="about" class="relative w-full py-28 px-4">
    <!-- Background Layer -->
    <img :src="yellowBack" alt="" aria-hidden="true" class="absolute inset-0 h-full w-full object-cover z-10" />

    <div class="container mx-auto relative z-20">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <!-- بخش تصاویر سمت راست -->
        <div class="flex flex-col gap-4 items-center">
          <img :src="kidsHappy1" alt="بچه‌ها" class="rounded-2xl w-full max-w-md" />
        </div>
        
        <!-- بخش متن سمت چپ -->
        <div class="text-[#735200] text-right">
          <h2 class="text-2xl md:text-3xl font-bold mb-6">
            چرا نظریه کودک آگاه مطرح شد؟
          </h2>
          <p class="text-sm md:text-base leading-relaxed mb-4 font-medium">
            کودک از ابتدا حامل آگاهی، احساس، معنا، کنجکاوی و استعدادهای
            بی‌کران است. مسئله این نیست که ما چگونه کودک را «تبدیل» کنیم؛
            مسئله این است که چگونه از آگاهی طبیعی او محافظت کنیم تا در مسیر
            زندگی خاموش نشود.
          </p>
          <p class="text-sm md:text-base leading-relaxed mb-4">
            دنیای امروز پر از آموزش است. اما پر از انسان‌های ناآرام، آگاه،
            خلاق و مسئولیت‌پذیر نیست. کودکان امروز خیلی زود وارد فشار، رقابت و
            انتظارات بزرگسالانه می‌شوند. نظریه کودک آگاه از یک پرسش متولد شد:
            اگر کودک را انسانی آگاه در حال شکوفایی ببینیم، تربیت چگونه تغییر
            می‌کند؟
          </p>
          <ul class="list-disc list-inside space-y-2 mb-6 text-sm md:text-base">
            <li>نسل پنجم: پرورش هویت و صلح درونی</li>
            <li>تمرکز روی رشد همه‌جانبه (ذهن، بدن، احساس)</li>
            <li>معماری فضا برای شکوفایی خلاقیت</li>
            <li>شکوفایی آگاهی</li>
          </ul>
          <button @click="$emit('scroll-to-consultation')"
            class="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition">
            درخواست مشاوره
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import kidsHappy1 from "@/assets/landing/kids-happy.svg?url";
import yellowBack from "@/assets/landing/backgroun-yellow.svg?url";

// تعریف event برای ارسال به والد
defineEmits(['scroll-to-consultation']);
</script>
