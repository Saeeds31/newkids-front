<!-- app.vue -->
<script setup></script>

<template>
  <div
    class="min-h-screen bg-gray-50"
    :style="{ paddingRight: 'var(--app-sidebar-width)' }"
  >
    <router-view />
  </div>
</template>
