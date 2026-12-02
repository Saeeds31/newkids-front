import api from "@/api/client";

export const managerActivitiesApi = {
  // GET /manager/activities
  async list(params = {}) {
    const { data } = await api.get("manager-activities", { params });
    return data?.data ?? data;
  },

  // GET /manager/activities/user
  async getUserActivities(params = {}) {
    const { data } = await api.get("manager-activities/user", { params });
    return data?.data ?? data;
  },

  // GET /manager/activities/model/{model}/{modelId}
  async getModelActivities(model, modelId) {
    const { data } = await api.get(`manager-activities/model/${model}/${modelId}`);
    return data?.data ?? data;
  }
};