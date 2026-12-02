<template>
  <!-- فیلتر بازه زمانی -->
  <div
    class="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
  >
    <span class="text-gray-400 text-sm">📅</span>
    <span class="text-sm text-gray-700">۳۰ روز گذشته</span>
    <svg
      class="w-4 h-4 text-gray-400"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M19 9l-7 7-7-7"
      />
    </svg>
  </div>
  <!-- دکمه دانلود -->
  <button
    class="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2 bg-white hover:bg-gray-50 transition-colors"
  >
    <img src="../../assets/icons/download.svg" alt="" />
  </button>
</template>
