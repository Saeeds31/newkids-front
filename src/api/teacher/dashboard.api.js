import api from "@/api/client";

export const teacherDashboardApi = {
  // GET /teacher/dashboard
  async getDashboard() {
    const { data } = await api.get("teacher/dashboard");
    return data?.data ?? data;
  }
};