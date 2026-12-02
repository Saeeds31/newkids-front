import api from "@/api/client";

export const parentReportsApi = {
  // GET /parent-reports
  async list(params = {}) {
    const { data } = await api.get("parent-reports", { params });
    return data?.data ?? data;
  },

  // GET /parent-reports/children
  async getChildren() {
    const { data } = await api.get("parent-reports/children");
    return data?.data ?? data;
  },

  // GET /parent-reports/:id
  async getById(id) {
    const { data } = await api.get(`parent-reports/${id}`);
    return data?.data ?? data;
  },

  // GET /parent-reports/child/:childId/tasks
  async getTasksForChild(childId) {
    const { data } = await api.get(`parent-reports/child/${childId}/tasks`);
    return data?.data ?? data;
  }
};