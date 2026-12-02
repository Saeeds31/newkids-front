import api from "@/api/client";

export const teacherClassesApi = {
  // GET /teacher-classes
  async list() {
    const { data } = await api.get("teacher-classes");
    return data?.data ?? data;
  },

  // GET /teacher-classes/today
  async getToday() {
    const { data } = await api.get("teacher-classes/today");
    return data?.data ?? data;
  },

  // GET /teacher-classes/weekly
  async getWeekly() {
    const { data } = await api.get("teacher-classes/weekly");
    return data?.data ?? data;
  },

  // GET /teacher-classes/:id
  async getById(id) {
    const { data } = await api.get(`teacher-classes/${id}`);
    return data?.data ?? data;
  },

  // GET /teacher-classes/:classId/students
  async getStudents(classId) {
    const { data } = await api.get(`teacher-classes/${classId}/students`);
    return data?.data ?? data;
  },
};
