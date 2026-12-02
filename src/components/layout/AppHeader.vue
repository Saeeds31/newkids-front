<!-- src/components/layout/AppHeader.vue -->
<template>
  <header class="sticky top-0 z-30 h-[10vh] border-b border-gray-200 bg-white/95 backdrop-blur">
    <div class="px-4 md:px-6 flex items-center justify-between" dir="rtl">
      <!-- سمت راست: اطلاعات کاربر -->
      <div class="flex items-center gap-3 mt-3">
        <!-- آواتار -->
        <div class="relative">
          <img :src="resolveImageUrl(auth.user.avatar)" v-if="auth.user"
            class="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow" alt="avatar" />
          <span class="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
        </div>

        <!-- نام و نقش -->
        <div class="leading-5 text-right">
          <p class="text-sm font-bold text-gray-900">
            {{ auth.fullName || "کاربر" }}
          </p>
          <p class="text-xs text-gray-500">{{ roleLabel }}</p>
        </div>
      </div>

      <!-- سمت چپ: جستجو + زنگوله -->
      <div class="flex items-center gap-3 mt-3">
        <!-- جستجو -->
        <div class="hidden md:flex items-center rounded-full bg-gray-100 px-4 h-9 min-w-[240px] gap-2">
          <SearchIcon class="h-4 w-4 opacity-50" />
          <input type="text" placeholder="جستجو"
            class="w-full bg-transparent outline-none text-sm placeholder:text-gray-400" />
        </div>

        <!-- نوتیفیکیشن -->
        <NotificationsDropdown @notification-click="handleNotificationClick" @view-all="handleViewAllNotifications" />
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from "vue";
import { useAuthStore } from "@/stores/auth";
import { useRouter } from "vue-router";
import NotificationsDropdown from "@/components/common/NotificationsDropdown.vue";
import SearchIcon from "@/assets/icons/search.svg?component";

const props = defineProps({
  hasNotifications: { type: Boolean, default: false },
});
const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
  if (!path) return "/static_images/images/noimage.png";
  if (/^https?:\/\//i.test(path)) return path;
  const clean = String(path).replace(/^\/+/, "");
  return IMAGE_BASE + clean;
}

const auth = useAuthStore();
const router = useRouter();
const menuOpen = ref(false);
const dropdownRef = ref(null);

const roleItems = [
  {
    value: "manager",
    label: "مدیر سیستم",
    activeClass: "text-amber-700 bg-amber-50",
  },
  { value: "teacher", label: "مربی", activeClass: "text-blue-700 bg-blue-50" },
  { value: "parent", label: "والد", activeClass: "text-green-700 bg-green-50" },
];

const roleLabel = computed(() => {
  const map = { manager: "مدیر", teacher: "مربی", parent: "والد" };
  return map[auth.role] ?? "کاربر";
});

const switchRole = (newRole) => {
  if (!auth.isManager) return;
  auth.role = newRole;
  localStorage.setItem("role", newRole);
  menuOpen.value = false;
  router.push(`/${newRole}`);
};

const handleNotificationClick = (notification) => {
  console.log("Notification clicked:", notification);
  // اینجا می‌توانید بر اساس notification اقدام کنید
  // مثلاً به صفحه مربوطه بروید
};

const handleViewAllNotifications = () => {
  router.push('/notifications');
};

const handleClickOutside = (e) => {
  if (dropdownRef.value && !dropdownRef.value.contains(e.target))
    menuOpen.value = false;
};
onMounted(() => document.addEventListener("click", handleClickOutside));
onUnmounted(() => document.removeEventListener("click", handleClickOutside));
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.15s,
    transform 0.15s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>