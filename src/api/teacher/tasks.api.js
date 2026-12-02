import api from "@/api/client";

export const teacherTasksApi = {
  // GET /teacher-tasks
  async list(params = {}) {
    const { data } = await api.get("teacher-tasks", { params });
    return data?.data ?? data;
  },

  // GET /teacher-tasks/statistics
  async getStatistics() {
    const { data } = await api.get("teacher-tasks/statistics");
    return data?.data ?? data;
  },

  // GET /teacher-tasks/classes
  async getClasses() {
    const { data } = await api.get("teacher-tasks/classes");
    return data?.data ?? data;
  },

  // GET /teacher-tasks/:taskId/record
  async getTaskForRecording(taskId) {
    const { data } = await api.get(`teacher-tasks/${taskId}/record`);
    return data?.data ?? data;
  },

  // POST /teacher-tasks/result
  async storeResult(payload) {
    const { data } = await api.post("teacher-tasks/result", payload);
    return data;
  },
  async storeBulkResults(payload) {
    const { data } = await api.post("teacher-tasks/results/bulk", payload);
    return data;
  },
};
