<template>
  <section id="world" class="md:py-16 max-md:px-4" dir="rtl">
    <div class="container mx-auto">
      <div class="mb-10 text-center md:mb-12">
        <h2 class="mb-3 text-3xl font-extrabold text-[#6F5600] md:text-4xl">
          دنیای نیوکیدز
        </h2>
        <p class="text-base font-medium text-[#7B7B72] md:text-base">
          ارائه برنامه‌های آموزشی متنوع برای توسعه مهارت‌های کودکان
        </p>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
        <div class="order-2 flex flex-col gap-4 md:col-span-8 md:gap-5">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
            <article
              class="flex min-h-[280px] flex-col justify-between rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847]"
            >
              <header class="text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.language.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.language.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.language.description }}
                </p>
              </header>
              <div class="mt-4 h-52 overflow-hidden rounded-2xl md:h-64 px-5">
                <img
                  :src="worldItems.language.image"
                  :alt="worldItems.language.title"
                  class="h-full w-full object-cover rounded-t-2xl"
                />
              </div>
            </article>

            <article
              class="flex min-h-[280px] flex-col justify-between rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847]"
            >
              <header class="text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.lab.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.lab.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.lab.description }}
                </p>
              </header>
              <div class="mt-4 h-52 overflow-hidden rounded-t-2xl md:h-64 px-5">
                <img
                  :src="worldItems.lab.image"
                  :alt="worldItems.lab.title"
                  class="h-full w-full object-cover rounded-t-2xl"
                />
              </div>
            </article>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-5">
            <article
              class="flex min-h-[250px] flex-col justify-between rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:min-h-[260px] sm:row-span-2"
            >
              <header class="text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.park.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.park.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.park.description }}
                </p>
              </header>
              <div
                class="mt-4 h-52 overflow-hidden md:h-96 max-md:px-5 md:pr-10"
              >
                <img
                  :src="worldItems.park.image"
                  :alt="worldItems.park.title"
                  class="block h-full w-full object-cover rounded-t-2xl md:rounded-tr-[50%] md:rounded-tl-none"
                />
              </div>
            </article>

            <article
              class="flex min-h-[250px] flex-col justify-between rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:min-h-[260px]"
            >
              <header class="text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.hall.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.hall.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.hall.description }}
                </p>
              </header>
              <div class="mt-4 h-52 overflow-hidden md:h-44 px-5">
                <img
                  :src="worldItems.hall.image"
                  :alt="worldItems.hall.title"
                  class="h-full w-full object-cover rounded-t-2xl"
                />
              </div>
            </article>

            <article
              class="relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:min-h-[260px]"
            >
              <header class="z-10 text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.art.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.art.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.art.description }}
                </p>
              </header>
              <div
                class="relative z-10 mt-4 h-52 w-full self-center overflow-hidden md:h-44 px-5"
              >
                <img
                  :src="worldItems.art.image"
                  :alt="worldItems.art.title"
                  class="h-full w-full object-cover rounded-t-2xl"
                />
              </div>
            </article>

            <article
              class="flex flex-col items-center justify-between gap-5 rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] sm:col-span-2 sm:flex-row"
            >
              <header class="flex-1 text-right p-5">
                <h3 class="text-xl font-bold md:text-2xl">
                  {{ worldItems.barista.title }}
                </h3>
                <div class="flex items-center justify-start gap-2 my-2">
                  <img :src="dotSvg" alt="" />
                  <span class="text-lg font-semibold font-mono text-white">
                    {{ worldItems.barista.subtitle }}
                  </span>
                </div>
                <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                  {{ worldItems.barista.description }}
                </p>
              </header>
              <div
                class="h-52 w-full shrink-0 overflow-hidden sm:w-60 md:h-56 max-md:px-5 md:py-5"
              >
                <img
                  :src="worldItems.barista.image"
                  :alt="worldItems.barista.title"
                  class="h-full w-full object-cover md:rounded-r-2xl max-md:rounded-t-2xl"
                />
              </div>
            </article>
          </div>
        </div>

        <div class="order-1 flex flex-col gap-4 md:col-span-4 md:gap-5">
          <article
            class="relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:min-h-[360px]"
          >
            <header class="z-10 text-right p-5">
              <h3 class="text-xl font-bold md:text-2xl">
                {{ worldItems.body.title }}
              </h3>
              <div class="flex items-center justify-start gap-2 my-2">
                <img :src="dotSvg" alt="" />
                <span class="text-lg font-semibold font-mono text-white">
                  {{ worldItems.body.subtitle }}
                </span>
              </div>
              <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                {{ worldItems.body.description }}
              </p>
            </header>
            <div
              class="mt-4 h-96 overflow-hidden rounded-t-2xl md:rounded-tr-2xl md:h-[450px] px-5 md:pr-0 md:pl-10"
            >
              <img
                :src="worldItems.body.image"
                :alt="worldItems.body.title"
                class="h-full w-full rounded-t-2xl md:rounded-tl-[50%] object-cover"
              />
            </div>
          </article>

          <article
            class="flex min-h-[220px] flex-col justify-between rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:min-h-[230px]"
          >
            <header class="text-right p-5">
              <h3 class="text-xl font-bold md:text-2xl">
                {{ worldItems.playhouse.title }}
              </h3>
              <div class="flex items-center justify-start gap-2 my-2">
                <img :src="dotSvg" alt="" />
                <span class="text-lg font-semibold font-mono text-white">
                  {{ worldItems.playhouse.subtitle }}
                </span>
              </div>
              <p class="text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
                {{ worldItems.playhouse.description }}
              </p>
            </header>
            <div class="mt-4 h-52 overflow-hidden md:h-60 px-5">
              <img
                :src="worldItems.playhouse.image"
                :alt="worldItems.playhouse.title"
                class="h-full w-full rounded-t-2xl object-cover"
              />
            </div>
          </article>
        </div>
      </div>

      <article
        class="mt-5 flex flex-col items-center justify-between gap-5 rounded-xl border border-[#E2A30F] bg-gradient-to-b from-[#F5B81C] to-[#F8C847] md:mt-6 md:flex-row"
      >
        <div class="flex-1 text-right p-6">
          <h3 class="text-xl font-bold  md:text-2xl">
            {{ worldItems.boarding.title }}
          </h3>
          <div
            class="flex items-center justify-start gap-2 my-2 md:justify-start md:py-7"
          >
            <img :src="dotSvg" alt="" />
            <span class="text-lg font-semibold font-mono text-white">
              {{ worldItems.boarding.subtitle }}
            </span>
          </div>
          <p class="max-w-4xl text-sm leading-6 text-[#8A7129] md:text-sm pt-2">
            {{ worldItems.boarding.description }}
          </p>
        </div>
        <div
          class="h-52 w-full shrink-0 overflow-hidden md:py-5 md:h-60 md:w-72 max-md:px-5"
        >
          <img
            :src="worldItems.boarding.image"
            :alt="worldItems.boarding.title"
            class="h-full w-full object-cover md:rounded-r-2xl max-md:rounded-t-2xl"
          />
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import dotSvg from "@/assets/landing/dot.svg?url";
import ImgLanguage from "@/assets/landing/Girl_teacher.png";
import ImgLab from "@/assets/landing/lab.png";
import ImgArt from "@/assets/landing/art.png";
import ImgHall from "@/assets/landing/hall.png";
import ImgPark from "@/assets/landing/park.png";
import ImgBarista from "@/assets/landing/barista.png";
import ImgBody from "@/assets/landing/body_mindfulness.png";
import ImgPlayHouse from "@/assets/landing/play.png";
import ImgBoarding from "@/assets/landing/Boy_reading.png";

const worldItems = {
  language: {
    title: "کـــلاس هـای دوزبـانـه",
    subtitle: "Language classes",
    description:
      "جایی برای ساختن خاطره‌های عمیق کودکانه، تولدها و جشن‌های خلاقانه.",
    image: ImgLanguage,
  },
  lab: {
    title: "آزمایشگاه کودک",
    subtitle: "Kids Lab",
    description:
      "جایی که علم لمس می‌شود؛ تجربه فیزیک، شیمی و نجوم در دستان کوچک جستجوگر.",
    image: ImgLab,
  },
  art: {
    title: "هنر و خلاقیت",
    subtitle: "Art & Creativity",
    description:
      "رهایی ذهن در دنیای رنگ‌ها؛ وقتی دست‌ها به جای کلمات حرف می‌زنند.",
    image: ImgArt,
  },
  hall: {
    title: "سالن مراسم و رویدادها",
    subtitle: "New Hall",
    description:
      "جایی برای ساختن خاطره‌های عمیق کودکانه، تولدها و جشن‌های خلاقانه.",
    image: ImgHall,
  },
  park: {
    title: "مینی پارک نیو کیدز",
    subtitle: "Mini Park",
    description:
      "لمس خاک، نور و آزادی؛ تجربه زندگی واقعی به دور از صفحه‌های دیجیتال.",
    image: ImgPark,
  },
  barista: {
    title: "تجربه باریستا و مهارت زندگی",
    subtitle: "BaryStarKids",
    description:
      "تجربه باریستای کوچک؛ تقویت اعتمادبه‌نفس و مسئولیت‌پذیری در فرآیند خلق کردن.",
    image: ImgBarista,
  },
  body: {
    title: "سلامت، بدن و خودمراقبتی",
    subtitle: "BodyKids",
    description:
      "آگاهی بدنی و خودمراقبتی؛ بدن کودک، اولین خانه امنیت و آرامش اوست.",
    image: ImgBody,
  },
  playhouse: {
    title: "خانه بازی نیوکیدز",
    subtitle: "Play House",
    description: "فضایی برای حرکت، تخیل و شادی بی‌مرز.",
    image: ImgPlayHouse,
  },
  boarding: {
    title: "پانسیون صبح و عصر | آرامش و رشد",
    subtitle: "Boarding House",
    description:
      "پانسیون نیوکیدز فقط نگهداری نیست؛ کودک در محیطی امن، آگاهانه و هدفمند وقت می‌گذراند. اینجا جایی است که او بازی می‌کند، تجربه می‌کند، یاد می‌گیرد و در آرامش رشد می‌کند.",
    image: ImgBoarding,
  },
};
</script>
