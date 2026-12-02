<template>
  <footer
    class="relative w-full overflow-hidden px-6 rtl flex flex-col justify-between"
  >
    <!-- Background Layer (شامل گل‌های پس‌زمینه بزرگ در طرفین) -->
    <img
      :src="footerBackSvg"
      alt=""
      aria-hidden="true"
      class="absolute inset-0 h-full w-full object-cover z-0"
    />

    <!-- محتوای مرکزی فوتر -->
    <div
      class="container mx-auto text-center flex flex-col items-center relative z-20 mt-10"
    >
      <!-- Logo & Brand -->
      <div class="flex flex-col items-center mb-6">
        <img
          src="@/assets/icons/login/Logo.png"
          alt="New Kids Logo"
          class="h-20 max-md:h-28 w-auto mb-4 object-contain"
        />

        <!-- افکت خط‌های زیر لوگو مشابه تصویر -->
        <div class="flex items-center justify-center w-full max-w-[280px] mb-2">
          <div
            class="h-[2px] flex-1 bg-gradient-to-l from-transparent to-black opacity-40"
          ></div>
          <div
            class="h-[2px] flex-1 bg-gradient-to-r from-transparent to-black opacity-40"
          ></div>
        </div>

        <h2 class="text-gray-900 font-black text-4xl tracking-tight mb-2">
          <span class="tracking-[0.3em] mr-4">New</span>
          <span class="tracking-[0.3em]">Kids</span>
        </h2>
        <span
          class="text-base md:text-base font-bold text-[#5F4300] max-md:mb-4"
          >نــسل جــدیدی از کـــودک آگـــاه</span
        >
      </div>

      <!-- بخش میانی شامل اطلاعات تماس همراه با دو شاخه در چپ و راست (در دسکتاپ) -->
      <div class="flex items-center justify-center gap-8 w-full max-w-4xl mb-8">
        <!-- شاخه گل سمت راست -->
        <img
          :src="golFooter"
          alt="decor branch"
          class="hidden md:block h-28 w-auto object-contain"
        />
        <!-- اطلاعات تماس و آدرس -->
        <div class="flex flex-col items-center gap-5">
          <!-- اینستاگرام و تلفن -->
          <div
            class="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-xs md:text-sm font-bold text-[#5F4300]"
          >
            <!-- Instagram -->
            <a
              href="https://instagram.com/NewKids.Gorgan"
              target="_blank"
              class="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span dir="ltr">NewKids.Gorgan</span>
              <img :src="instagramSvg" alt="Instagram" class="w-5 h-5" />
            </a>

            <!-- Phone -->
            <a
              href="tel:09111701708"
              class="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <span dir="ltr">۰۹۱۱-۱۷۰-۱۷۰۸</span>
              <img :src="callSvg" alt="Phone" class="w-5 h-5" />
            </a>
          </div>

          <!-- Address -->
          <div
            class="flex items-center gap-2 text-xs md:text-sm font-bold text-[#5F4300]"
          >
            <img :src="locationSvg" alt="Location" class="w-5 h-5" />
            <span>گرگان، عدالت ۷۲/۲، شعبه مرکزی</span>
          </div>

          <!-- اینماد (نماد اعتماد الکترونیک) -->
          <div class="mt-2">
            <a
              referrerpolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=6816420&Code=mbhBzIxjqt97Tth3Y15Fm0uVDQYqQJzb"
              class="inline-block hover:opacity-90 transition-opacity"
            >
              <img
                referrerpolicy="origin"
                src="https://trustseal.enamad.ir/logo.aspx?id=6816420&Code=mbhBzIxjqt97Tth3Y15Fm0uVDQYqQJzb"
                alt="نماد اعتماد الکترونیک"
                style="cursor: pointer"
                code="mbhBzIxjqt97Tth3Y15Fm0uVDQYqQJzb"
                class="h-10 md:h-12 w-auto"
              />
            </a>
          </div>
        </div>

        <!-- شاخه گل سمت چپ (قرینه شده) -->
        <img
          :src="golFooter"
          alt="decor branch"
          class="hidden md:block h-28 w-auto object-contain transform scale-x-[-1]"
        />
      </div>
    </div>

    <!-- Bottom Bar (Copyright) -->
    <div
      class="relative z-20 border-t border-black/20 mt-12 py-4 flex flex-col md:flex-row justify-between items-center text-sm md:text-sm text-gray-500 gap-4 container mx-auto"
    >
      <p>کلیه حقوق این وب‌سایت به نیوکیدز تعلق دارد</p>
      <div class="flex gap-1 items-center">
        <span
          >طراحی و پیاده سازی توسط تیم
          <a
            href="https://padhosha.ir"
            target="_blank"
            class="text-[#5F4300] hover:underline hover:text-[#4c390e] transition-colors"
            >پـدهـوشـا</a
          >
        </span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import golFooter from "@/assets/landing/gol-footer.svg?url";
import locationSvg from "@/assets/landing/location.svg?url";
import callSvg from "@/assets/landing/call-calling.svg?url";
import instagramSvg from "@/assets/landing/instagram.svg?url";
import footerBackSvg from "@/assets/landing/background-footer.svg?url";
</script>
