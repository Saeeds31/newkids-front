<!-- src/layouts/AuthShell.vue -->
<template>
  <main class="min-h-screen flex items-center justify-center px-4 py-10 ">
    <section class="grid w-full max-w-5xl gap-6 md:grid-cols-2 items-center">
      <slot name="left" />
      <slot name="right" />
    </section>
  </main>
</template>

<script setup></script>
