<!-- src/components/layout/AppSidebar.vue -->
<template>
  <aside :class="[
    'fixed right-0 top-0 z-40 border-l border-gray-200 flex flex-col transition-all duration-300 h-screen',
    collapsed ? 'w-[72px]' : 'w-[72px] lg:w-[270px]',
  ]">
    <!-- برند -->
    <div :class="[
      'h-[10vh] flex flex-col items-center justify-center px-2 border-b border-gray-200 shrink-0',
      collapsed ? '' : 'lg:flex-row lg:justify-between lg:px-6',
    ]">
      <h1 :class="[
        'text-[18px] leading-none font-extrabold text-amber-500 tracking-tight',
        collapsed ? '' : 'lg:text-[40px]',
      ]">
        نیوکیدز
      </h1>

      <button :class="[
        'h-10 w-10 grid place-items-center rounded-full text-amber-500 hover:bg-amber-50 transition',
        collapsed ? 'mt-2 lg:mt-2' : 'mt-2 lg:mt-0',
      ]" :title="collapsed ? 'باز کردن منو' : 'بستن منو'" @click="toggleCollapse">
        <img src="../../assets/Sidebar-Bottom.svg" alt="" class="transition-transform duration-300"
          :class="collapsed ? 'rotate-180' : 'rotate-0'" />
      </button>
    </div>

    <!-- تیتر پنل (فقط دسکتاپ + حالت باز) -->

    <nav class="mt-4" :class="['px-2 py-3 space-y-2', collapsed ? '' : 'lg:px-4 lg:py-0']">
      <RouterLink v-for="item in visibleMenu" :key="item.to" :to="item.to" :class="[
        'group flex items-center justify-center gap-0 rounded-lg py-2 transition-all',
        collapsed ? 'px-2' : 'px-2 lg:px-4 lg:justify-start lg:gap-2',
        isActive(item.to)
          ? 'bg-amber-400 text-black font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.06)]'
          : 'text-gray-800 hover:bg-white',
      ]" :title="item.label">
        <img v-if="item.iconSrc" :src="item.iconSrc" class="w-5 shrink-0" alt="" />
        <component v-else :is="item.icon" class="w-4 h-4 shrink-0" stroke-width="1.8" />
        <span :class="collapsed ? 'hidden' : 'hidden lg:inline truncate'">{{
          item.label
        }}</span>
      </RouterLink>

      <!-- خروج -->
      <div :class="['p-2', collapsed ? '' : 'lg:p-4']">
        <button @click="logout" :class="[
          'w-full flex items-center justify-center rounded-xl gap-0 py-3 px-1 transition text-red-500 hover:bg-red-50',
          collapsed ? '' : 'lg:justify-start lg:gap-2',
        ]" title="خروج">
          <img :src="logoutIconSrc" class="w-5 rotate-180" alt="" />
          <span :class="collapsed ? 'hidden' : 'hidden lg:inline'">خروج</span>
        </button>
      </div>

      <div v-if="visibleMenu.length === 0" :class="[
        'px-4 py-3 text-xs text-gray-400',
        collapsed ? 'hidden' : 'hidden lg:block',
      ]">
        هیچ منوی قابل دسترسی وجود ندارد.
      </div>
    </nav>

    <!-- کارت پایین (فقط دسکتاپ + حالت باز) -->
    <div :class="[
      'mt-auto mx-auto mb-4 bg-[#ecebeb] p-6 rounded-2xl shrink-0',
      collapsed ? 'hidden' : 'hidden lg:block',
    ]">
      <img src="../../assets/img/goldon.svg" alt="" class="mr-4" />
      <p class="pt-2 text-center">امروز تو بهترین خودتی<br />ادامه بده ...</p>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref, h, onMounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

// وضعیت جمع‌شدگی سایدبار (فقط در دسکتاپ تأثیرگذار)
const collapsed = ref(false);
function toggleCollapse() {
  collapsed.value = !collapsed.value;
}
// ── به‌روزرسانی CSS variable برای عرض سایدبار ──────────────
function updateSidebarWidth() {
  // در موبایل (کمتر از 1024px) کلاس lg اعمال نمی‌شود،
  // پس یا عرض 72px است یا اگر پنجره بزرگ باشد، 270px بسته به collapsed
  const width = window.innerWidth < 1024 ? 72 : collapsed.value ? 72 : 270;
  document.documentElement.style.setProperty(
    "--app-sidebar-width",
    `${width}px`,
  );
}

onMounted(updateSidebarWidth);
watch(collapsed, updateSidebarWidth);
window.addEventListener("resize", updateSidebarWidth);

// پاک‌سازی listener (اختیاری، اما بهتر است در onUnmounted)
import { onUnmounted } from "vue";
onUnmounted(() => {
  window.removeEventListener("resize", updateSidebarWidth);
});

// ─── آیکون‌های SVG محلی ───────────────────────────────────────────
// manager
import mDashboard from "../../assets/icons/manager/01.svg?url";
import mClasses from "../../assets/icons/manager/02.svg?url";
import mLessons from "../../assets/icons/manager/book.svg?url";
import mKids from "../../assets/icons/manager/03.svg?url";
import mTeachers from "../../assets/icons/manager/04.svg?url";
import mTasks from "../../assets/icons/manager/05.svg?url";
import mReports from "../../assets/icons/manager/06.svg?url";
import mNotifications from "../../assets/icons/manager/07.svg?url";
import mSettings from "../../assets/icons/manager/08.svg?url";
import mLogout from "../../assets/icons/manager/09.svg?url";

// teacher
import tDashboard from "../../assets/icons/teacher/01.svg?url";
import tClasses from "../../assets/icons/teacher/02.svg?url";
import tNotifications from "../../assets/icons/teacher/03.svg?url";
import tSettings from "../../assets/icons/teacher/04.svg?url";
import tLogout from "../../assets/icons/teacher/05.svg?url";
import tObservations from "@/assets/icons/teacher/06.svg?url";
import tTasks from "@/assets/icons/teacher/07.svg?url";

// parent
import pDashboard from "../../assets/icons/parent/01.svg?url";
import pReports from "../../assets/icons/parent/02.svg?url";
import pNotifications from "../../assets/icons/parent/03.svg?url";
import pSettings from "../../assets/icons/parent/04.svg?url";
import pLogout from "../../assets/icons/parent/05.svg?url";

const icon = (d) => ({
  name: "Icon",
  render() {
    return h(
      "svg",
      {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      },
      d.map((p) => h("path", { d: p })),
    );
  },
});
const LogoutIcon = icon([
  "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
  "M16 17l5-5-5-5",
  "M21 12H9",
]);

const icons = {
  manager: { logout: mLogout },
  teacher: { logout: tLogout },
  parent: { logout: pLogout },
};

const menusByRole = {
  manager: [
    { label: "داشبورد", to: "/manager", iconSrc: mDashboard, perm: null },
    {
      label: "مدیریت کلاس‌ها",
      to: "/manager/classes",
      iconSrc: mClasses,
      perm: "class_view",
    },
    {
      label: "مدیریت دروس",
      to: "/manager/Lessons",
      iconSrc: mLessons,
      perm: "student_view",
    },
    {
      label: "مدیریت کودکان",
      to: "/manager/kids",
      iconSrc: mKids,
      perm: "student_view",
    },
    {
      label: "مدیریت مربیان",
      to: "/manager/teachers",
      iconSrc: mTeachers,
      perm: "user_view",
    },
    {
      label: "مدیریت زمانبندی",
      to: "/manager/class-time",
      iconSrc: mSettings,
      perm: "user_view",
    },
    {
      label: "مدیریت وظایف",
      to: "/manager/tasks",
      iconSrc: mTasks,
      perm: "task_view",
    },
    {
      label: "آخرین فعالیت ها",
      to: "/manager/reports",
      iconSrc: mReports,
      perm: null,
    },

  ],
  teacher: [
    {
      label: "داشبورد",
      to: "/teacher",
      iconSrc: tDashboard,
      perm: "dashboard_view",
    },
    {
      label: "کلاس‌ها",
      to: "/teacher/classes",
      iconSrc: tClasses,
      perm: "class_view",
    },
    {
      label: "تاریخچه وظایف",
      to: "/teacher/tasks",
      iconSrc: tTasks,
      perm: "task_view",
    },

    {
      label: "پیام ها",
      to: "/teacher/chat",
      iconSrc: tSettings,
      perm: null,
    },
  ],
  parent: [
    { label: "داشبورد", to: "/parent", iconSrc: pDashboard, perm: null },
    {
      label: "گزارش فرزند",
      to: "/parent/reports",
      iconSrc: pReports,
    },
    {
      label: "پیام ها",
      to: "/parent/chat",
      iconSrc: pNotifications,
    },

  ],
};

const logoutIconSrc = computed(() => {
  const role = (auth.role || "teacher").toLowerCase();
  return  mLogout; // mLogout به عنوان fallback
});
const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const currentRole = computed(() => auth.role || "teacher");

const visibleMenu = computed(() => {
  const list = menusByRole[currentRole.value] || [];
  return list.filter((item) => !item.perm || auth.hasPermission(item.perm));
});

function isActive(path) {
  return route.path === path;
}

function logout() {
  auth.clearAuth();
  router.push("/login");
}
</script>
