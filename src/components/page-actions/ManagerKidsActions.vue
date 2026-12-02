<!-- src/components/page-actions/ManagerKidsActions.vue -->
<template>
  <div class="flex items-center gap-2">
    <!-- افزودن باقچه جدید -->
    <button
      class="flex items-center gap-1.5 px-4 h-9 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 4v16m8-8H4"
        />
      </svg>
      افزودن باقچه جدید
    </button>

    <!-- ثبت مربی جدید -->
    <button
      class="flex items-center gap-1.5 px-4 h-9 rounded-xl border border-gray-200 bg-white text-gray-700 text-sm font-semibold hover:bg-gray-50 transition"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M12 4v16m8-8H4"
        />
      </svg>
      ثبت مربی جدید
    </button>
    <!-- دانلود -->
    <button
      class="flex items-center justify-center w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-500 hover:bg-gray-50 transition"
      title="دانلود"
    >
      <img src="../../assets/icons/download.svg" alt="" />
    </button>
  </div>
</template>
