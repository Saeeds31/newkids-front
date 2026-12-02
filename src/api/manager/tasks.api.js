import api from "@/api/client";

function isFile(value) {
  return value instanceof File || value instanceof Blob;
}

function toFormData(payload = {}) {
  const fd = new FormData();

  const allowed = [
    "title",
    "labels",
    "color_code",
    "description",
    "type",
    "start_date",
    "end_date",
    "day_of_week",
    "start_time",
    "end_time",
    "duration_days",
    "routine_expire_at",
    "assignments",
    "evaluation_criteria",
  ];

  allowed.forEach((key) => {
    const value = payload[key];
    if (value === null || value === undefined) return;

    if (key === "assignments" && Array.isArray(value)) {
      value.forEach((assignment, index) => {
        if (assignment.class_id)
          fd.append(`assignments[${index}][class_id]`, assignment.class_id);
        if (assignment.teacher_id)
          fd.append(`assignments[${index}][teacher_id]`, assignment.teacher_id);
      });
      return;
    }

    if (key === "evaluation_criteria" && Array.isArray(value)) {
      value.forEach((criterion, index) => {
        if (criterion.criterion_type)
          fd.append(
            `evaluation_criteria[${index}][criterion_type]`,
            criterion.criterion_type,
          );
        if (criterion.criterion_id)
          fd.append(
            `evaluation_criteria[${index}][criterion_id]`,
            criterion.criterion_id,
          );
        if (criterion.weight !== undefined)
          fd.append(`evaluation_criteria[${index}][weight]`, criterion.weight);
        if (criterion.max_score !== undefined)
          fd.append(
            `evaluation_criteria[${index}][max_score]`,
            criterion.max_score,
          );
      });
      return;
    }

    if (key === "labels" && Array.isArray(value)) {
      fd.append(key, value.join(","));
      return;
    }

    fd.append(key, String(value));
  });

  return fd;
}

export const managerTasksApi = {
  // GET /manager/tasks
  async list(params = {}) {
    const { data } = await api.get("manager/tasks", { params });
    return data?.data ?? data;
  },

  // GET /manager/tasks/:id
  async getById(id) {
    const { data } = await api.get(`manager/tasks/${id}`);
    return data?.data ?? data;
  },

  // POST /manager/tasks
  async create(payload) {
    const formData = toFormData(payload);
    const { data } = await api.post("manager/tasks", formData);
    return data;
  },

  // PUT /manager/tasks/:id
  async update(id, payload) {
    const formData = toFormData(payload);
    formData.append("_method", "PUT");
    const { data } = await api.post(`manager/tasks/${id}`, formData);
    return data;
  },

  // DELETE /manager/tasks/:id
  async remove(id) {
    const { data } = await api.delete(`manager/tasks/${id}`);
    return data;
  },

  // GET /manager/tasks/criteria-options
  async getCriteriaOptions() {
    const { data } = await api.get("manager/tasks-api/criteria-options");
    return data?.data ?? data;
  },

  // GET /manager/tasks/assignment-options
  async getAssignmentOptions() {
    const { data } = await api.get("manager/tasks-api/assignment-options");
    return data?.data ?? data;
  },

  // GET /manager/tasks/by-status
  async getByStatus(status = "all") {
    const { data } = await api.get("manager/tasks-api/by-status", {
      params: { status },
    });
    return data?.data ?? data;
  },

  // GET /manager/tasks/summary
  async getSummary() {
    const { data } = await api.get("manager/tasks-api/summary");
    return data?.data ?? data;
  },

  // GET /manager/tasks/class/:classId
  async getByClass(classId) {
    const { data } = await api.get(`manager/tasks-api/class/${classId}`);
    return data?.data ?? data;
  },

  // GET /manager/tasks/teacher/:teacherId
  async getByTeacher(teacherId) {
    const { data } = await api.get(`manager/tasks-api/teacher/${teacherId}`);
    return data?.data ?? data;
  },

  // GET /manager/tasks/:taskId/results
  async getResults(taskId) {
    const { data } = await api.get(`manager/tasks-api/${taskId}/results`);
    return data?.data ?? data;
  },

  // GET /manager/tasks/:taskId/statistics
  async getStatistics(taskId) {
    const { data } = await api.get(`manager/tasks-api/${taskId}/statistics`);
    return data?.data ?? data;
  },

  // POST /manager/tasks/:taskId/complete
  async completeTask(taskId, payload) {
    const { data } = await api.post(
      `manager/tasks-api/${taskId}/complete`,
      payload,
    );
    return data;
  },

  // POST /manager/tasks/result
  async storeResult(payload) {
    const { data } = await api.post("manager/tasks-api/result", payload);
    return data;
  },
  async getStatistics(taskId) {
    const { data } = await api.get(`manager/tasks-api/${taskId}/statistics`);
    return data?.data ?? data;
  },
};
