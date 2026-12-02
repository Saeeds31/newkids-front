import api from "@/api/client";

export const parentDashboardApi = {
  // GET /parent/dashboard
  async getDashboard() {
    const { data } = await api.get("parent/dashboard");
    return data?.data ?? data;
  },

  // GET /parent/children/:childId
  async getChildDetail(childId) {
    const { data } = await api.get(`parent/children/${childId}`);
    return data?.data ?? data;
  }
};