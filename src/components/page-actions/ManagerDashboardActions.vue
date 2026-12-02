<!-- src/components/page-actions/ManagerDashboardActions.vue -->
<template>
  <div class="flex items-center gap-2">
    <router-link to="/manager/classes?modal=true" class="btn-secondary">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      افزودن باغچه جدید
    </router-link>

    <router-link to="/manager/teachers?modal=true" class="btn-secondary">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
      ثبت مربی جدید
    </router-link>

    <!-- <button class="btn-icon">
      <img src="../../assets/icons/download.svg" alt="دانلود" />
    </button> -->
  </div>
</template>
