<!-- \src\pages\LoginView.vue -->
<template>
  <AuthShell>
    <template #right>
      <aside
        class="hidden md:flex h-full min-h-[520px] flex-col items-center justify-center rounded-2xl bg-brand-400 text-white shadow-card"
      >
        <div class="text-center w-36">
          <!-- <p class="text-4xl font-semibold tracking-tight">نیوکیدز</p> -->
          <img src="../assets/icons/login/Logo.png" alt="">
        </div>
      </aside>
    </template>

    <template #left>
      <section
        class="flex h-full min-h-[520px] flex-col justify-center rounded-2xl bg-white/95 px-6 py-10 md:px-12 md:py-14 shadow-card"
      >
        <LoginForm />
      </section>
    </template>
  </AuthShell>
</template>

<script setup>
import AuthShell from "@/layouts/AuthShell.vue";
import LoginForm from "@/components/auth/LoginForm.vue";
</script>
