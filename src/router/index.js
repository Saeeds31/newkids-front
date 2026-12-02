// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import RoleLayout from "@/layouts/RoleLayout.vue";
import LandingLayout from "@/components/layout/LandingLayout.vue";

const routes = [
  {
    path: "/",
    component: LandingLayout,
    meta: { public: true },
    children: [
      {
        path: "",
        name: "landing",
        component: () => import("@/pages/landings/index.vue"),
      },
      {
        path: "about-us",
        name: "about-us",
        component: () => import("@/pages/landings/about.vue"),
      },
    ],
  },

  // ۲. صفحه لاگین (کامپوننت اختصاصی لاگین)
  {
    path: "/login",
    name: "login",
    component: () => import("@/pages/LoginView.vue"),
    meta: { public: true },
  },

  // پنل معلم (Teacher Panel)
  {
    path: "/teacher",
    component: RoleLayout,
    meta: { role: "teacher", panelTitle: "پنل کاربری", requiresAuth: true },
    children: [
      {
        path: "",
        component: () => import("@/pages/Teacher/DashboardView.vue"),
        meta: {
          pageName: "داشبورد",
          title: "داشبورد",
          pageActions: "TeacherDashboardActions",
        },
      },

      {
        path: "classes",
        component: () => import("@/pages/Teacher/ClassesView.vue"),
        meta: {
          pageName: "کلاس‌ها",
          title: "کلاس‌ها",
        },
      },

      {
        path: "classes/:id",
        component: () => import("@/pages/Teacher/ClassDetailView.vue"),
        meta: {
          permission: "class_view",
          pageName: "جزئیات کلاس",
          title: "جزئیات کلاس",
        },
      },
      {
        path: "tasks",
        component: () => import("@/pages/Teacher/TasksHistoryView.vue"),
        meta: {
          permission: "task_view",
          pageName: "تاریخچه وظایف",
          title: "تاریخچه وظایف",
        },
      },
      {
        path: "notifications",
        component: () => import("@/pages/Teacher/NotificationsView.vue"),
        meta: { pageName: "اعلانات", title: "اعلانات" },
      },
      {
        path: "chat",
        component: () => import("@/pages/ChatView.vue"),
        meta: {
          pageName: "پیام ها",
          title: "پیام ها",
        },
      },
    ],
  },

  // پنل والدین (Parent Panel)
  {
    path: "/parent",
    component: RoleLayout,
    meta: { role: "parent", panelTitle: "پنل والدین", requiresAuth: true },
    children: [
      {
        path: "",
        component: () => import("@/pages/Parent/DashboardView.vue"),
        meta: { pageName: "داشبورد", title: "داشبورد" },
      },
      {
        path: "reports",
        component: () => import("@/pages/Parent/ReportsView.vue"),
        meta: {
          pageName: "گزارش‌ها",
          title: "گزارش‌ها",
        },
      },
      {
        path: "chat",
        component: () => import("@/pages/ChatView.vue"),
        meta: { pageName: "اعلان‌ها", title: "اعلان‌ها" },
      },
      {
        path: "settings",
        component: () => import("@/pages/Parent/SettingsView.vue"),
        meta: { pageName: "پیام ها", title: "پیام ها" },
      },
    ],
  },

  // پنل مدیریت (Manager Panel)
  {
    path: "/manager",
    component: RoleLayout,
    meta: { role: "manager", panelTitle: "پنل مدیریت", requiresAuth: true },
    children: [
      {
        path: "",
        component: () => import("@/pages/Manager/DashboardView.vue"),
        meta: {
          pageName: "داشبورد",
          title: "داشبورد",
          pageActions: "ManagerDashboardActions",
        },
      },
      {
        path: "classes",
        component: () => import("@/pages/Manager/ClassesView.vue"),
        meta: {
          pageName: "مدیریت کلاس‌ها",
          title: "مدیریت کلاس‌ها",
          pageActions: "ManagerClassesActions",
        },
      },
      {
        path: "Lessons",
        component: () => import("@/pages/Manager/LessonsView.vue"),
        meta: { pageName: "مدیریت دروس", title: "مدیریت دروس" },
      },
      {
        path: "kids",
        component: () => import("@/pages/Manager/KidsView.vue"),
        meta: { pageName: "دانش‌آموزان", title: "دانش‌آموزان" },
      },
      {
        path: "class-time",
        component: () => import("@/pages/Manager/ClassScheduleView.vue"),
        meta: { pageName: "زمانبندی", title: "زمانبندی کلاس ها" },
      },
      {
        path: "teachers",
        component: () => import("@/pages/Manager/TeachersView.vue"),
        meta: { pageName: "معلمان", title: "معلمان" },
      },
      {
        path: "tasks",
        component: () => import("@/pages/Manager/TasksView.vue"),
        meta: { pageName: "تسک‌ها", title: "تسک‌ها" },
      },
      {
        path: "reports",
        component: () => import("@/pages/Manager/ReportsView.vue"),
        meta: { pageName: "گزارش‌ها", title: "گزارش‌ها" },
      },
      {
        path: "notifications",
        component: () => import("@/pages/Manager/NotificationsView.vue"),
        meta: { pageName: "اعلان‌ها", title: "اعلان‌ها" },
      },
      {
        path: "settings",
        component: () => import("@/pages/Manager/SettingsView.vue"),
        meta: { pageName: "تنظیمات", title: "تنظیمات" },
      },
    ],
  },

  // ۳. ریدایرکت تمام صفحات ناشناخته و متفرقه به لندینگ
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// گارد امنیت صفحات (Navigation Guard)
// router.beforeEach((to) => {
//   const auth = useAuthStore();

//   const publicPaths = ["/", "/login"];
//   if (publicPaths.includes(to.path)) {
//     return true;
//   }

//   if (!auth.isAuthenticated) {
//     return "/login";
//   }

//   const requiredRole = to.matched.find((r) => r.meta.role)?.meta.role;
//   if (requiredRole && auth.role !== requiredRole) {
//     return `/${auth.role}`;
//   }

//   if (to.meta.permission && !auth.hasPermission(to.meta.permission)) {
//     return `/${auth.role}`;
//   }

//   return true;
// });

router.beforeEach((to) => {
  const auth = useAuthStore();

  if (to.matched.some((route) => route.meta.public)) {
    return true;
  }

  if (!auth.isAuthenticated) {
    return "/login";
  }

  const requiredRole = to.matched.find((r) => r.meta.role)?.meta.role;
  if (requiredRole && auth.role !== requiredRole) {
    return `/${auth.role}`;
  }

  if (to.meta.permission && !auth.hasPermission(to.meta.permission)) {
    return `/${auth.role}`;
  }

  return true;
});

export default router;
