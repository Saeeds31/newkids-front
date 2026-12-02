<!-- src/layouts/RoleLayout.vue -->
<template>
  <div class="min-h-screen bg-[#ffffff]">
    <AppSidebar :role="role" />

    <div class="">
      <AppHeader :role="role" :user="user" />

      <main class="p-4 space-y-4">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed, defineAsyncComponent } from "vue";
import { useRoute } from "vue-router";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppSidebar from "@/components/layout/AppSidebar.vue";
import PageTop from "@/components/ui/PageTop.vue";
import { useAuthStore } from "@/stores/auth";

const route = useRoute();
const auth = useAuthStore();

const role = computed(() => auth.role);
const user = computed(() => auth.user);

// panelTitle از meta والد (RoleLayout route) یا fallback
const panelTitle = computed(() => {
  return route.matched.find((r) => r.meta.panelTitle)?.meta.panelTitle || "پنل";
});

const actionMap = {
  ManagerDashboardActions: defineAsyncComponent(
    () => import("@/components/page-actions/ManagerDashboardActions.vue"),
  ),
  TeacherDashboardActions: defineAsyncComponent(
    () => import("@/components/page-actions/TeacherDashboardActions.vue"),
  ),
  ManagerClassesActions: defineAsyncComponent(
    () => import("@/components/page-actions/ManagerClassesActions.vue"),
  ),
  ManagerKidsActions: defineAsyncComponent(
    () => import("@/components/page-actions/ManagerKidsActions.vue"),
  ),
  ManagerTeachersActions: defineAsyncComponent(
    () => import("@/components/page-actions/ManagerTeachersActions.vue"),
  ),
};

const currentActions = computed(() => {
  const key = route.meta.pageActions;
  return key ? (actionMap[key] ?? null) : null;
});
</script>
