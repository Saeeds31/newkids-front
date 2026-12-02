import api from "@/api/client";

export const managerClassScheduleApi = {
  // GET /manager/classes-time
  async list(params = {}) {
    const { data } = await api.get("manager/classes-time", { params });
    return data?.data ?? data ?? [];
  },

  // POST /manager/classes-time
  async create(payload) {
    const { data } = await api.post("manager/classes-time", payload);
    return data;
  },

  // PUT /manager/classes-time/:id
  async update(id, payload) {
    const { data } = await api.put(`manager/classes-time/${id}`, payload);
    return data;
  },

  // DELETE /manager/classes-time/:id
  async remove(id) {
    const { data } = await api.delete(`manager/classes-time/${id}`);
    return data;
  },

  // GET /manager/classes-time/class/:classId
  async getByClass(classId) {
    const { data } = await api.get(`manager/classes-time/class/${classId}`);
    return data?.data ?? data;
  },

  // GET /manager/classes-time/subject/:subjectId
  async getBySubject(subjectId) {
    const { data } = await api.get(`manager/classes-time/subject/${subjectId}`);
    return data?.data ?? data;
  },

  // GET /manager/classes-time/class/:classId/free-times/:dayOfWeek
  async getFreeTimes(classId, dayOfWeek) {
    const { data } = await api.get(`manager/classes-time/class/${classId}/free-times/${dayOfWeek}`);
    return data?.data ?? data;
  },

  // GET /manager/classes-time/form-data
  async getFormData() {
    const { data } = await api.get("manager/classes-time-form-data");
    return data?.data ?? data;
  }
};