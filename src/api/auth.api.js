// src/api/auth.api.js
import api from "@/api/client";

export const authApi = {
  async checkLogin(mobile) {
    const formData = new FormData();
    formData.append("mobile", mobile);
    const response = await api.post("public/check-login", formData);
    return response.data;
  },

  async loginWithPassword(mobile, password) {
    const formData = new FormData();
    formData.append("mobile", mobile);
    formData.append("password", password);
    const response = await api.post("public/login-password", formData);
    return response.data;
  },

  async sendOtp(mobile) {
    const formData = new FormData();
    formData.append("mobile", mobile);
    const response = await api.post("public/send-otp", formData);
    return response.data;
  },

  async verifyOtp(mobile, token) {
    const formData = new FormData();
    formData.append("mobile", mobile);
    formData.append("token", token);
    const response = await api.post("public/verify-otp", formData);
    return response.data;
  },

  async logout() {
    await api.get("public/logout");
    return true;
  },
};
