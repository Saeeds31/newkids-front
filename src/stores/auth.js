// src/stores/auth.js
import { defineStore } from "pinia";
import { authApi } from "@/api/auth.api";
import { toast } from "vue3-toastify";
import { ROLE_PERMISSIONS } from "@/constants/permissions";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    user: JSON.parse(localStorage.getItem("user")) || null,
    role: localStorage.getItem("role") || null,
    permissions: JSON.parse(localStorage.getItem("permissions")) || [],
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isManager: (state) => state.role === "manager",
    isTeacher: (state) => state.role === "teacher",
    isParent: (state) => state.role === "parent",
    getUserRole: (state) => state.role,
    getUserPermissions: (state) => state.permissions,
    hasPermission: (state) => (permission) =>
      state.permissions.includes(permission),
    fullName: (state) => {
      if (!state.user) return "";
      const { first_name, last_name, name } = state.user;
      if (first_name || last_name)
        return `${first_name ?? ""} ${last_name ?? ""}`.trim();
      return name ?? "";
    },
  },

  actions: {
    setAuth({ token, user, role, permissions }) {
      console.log("[auth] setAuth called with:", {
        token,
        user,
        role,
        permissions,
      });

      this.token = token;
      this.user = user;

      // پردازش نقش: API یک آرایه برمی‌گرداند، slug را استخراج کن
      if (role) {
        this.role =
          Array.isArray(role) && role.length > 0 ? role[0].slug : role;
      } else if (Array.isArray(user?.roles) && user.roles.length > 0) {
        // fallback برای ساختار قدیمی
        this.role = user.roles[0].slug;
      } else {
        this.role = null;
      }

      this.permissions = permissions?.length
        ? permissions
        : ROLE_PERMISSIONS[this.role] || [];

      console.log("[auth] state after setAuth:", {
        token: this.token,
        user: this.user,
        role: this.role,
        permissions: this.permissions,
        fullName: this.fullName,
      });

      if (token) localStorage.setItem("token", token);
      if (user) localStorage.setItem("user", JSON.stringify(user));
      if (this.role) localStorage.setItem("role", this.role);
      localStorage.setItem("permissions", JSON.stringify(this.permissions));
    },

    clearAuth() {
      this.token = null;
      this.user = null;
      this.role = null;
      this.permissions = [];
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("role");
      localStorage.removeItem("permissions");
    },

    async checkLogin(mobile) {
      const response = await authApi.checkLogin(mobile);
      console.log("[auth] checkLogin response:", response);
      return response;
    },

    async loginWithPassword(mobile, password) {
      const response = await authApi.loginWithPassword(mobile, password);
      console.log("[auth] loginWithPassword raw response:", response);
      // پاس دادن کامل داده: توکن، کاربر، نقش (که ممکن است آرایه باشد)، و مجوزها
      this.setAuth({
        token: response.token,
        user: response.user,
        role: response.role, // ← اصلاح‌شده
        permissions: response.permissions || [],
      });
      return response;
    },

    async sendOtp(mobile) {
      const response = await authApi.sendOtp(mobile);
      console.log("[auth] sendOtp response:", response);
      return response;
    },

    async verifyOtp(mobile, token) {
      const response = await authApi.verifyOtp(mobile, token);
      console.log("[auth] verifyOtp raw response:", response);
      this.setAuth({
        token: response.token,
        user: response.user,
        role: response.role, // ← اصلاح‌شده
        permissions: response.permissions || [],
      });
      return response;
    },

    async logout() {
      try {
        await authApi.logout();
        this.clearAuth();
        toast.success("با موفقیت خارج شدید");
        return true;
      } catch {
        this.clearAuth();
        toast.error("خطا در خروج از سیستم");
      }
    },
  },
});
