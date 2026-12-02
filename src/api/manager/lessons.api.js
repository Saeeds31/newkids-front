import api from "@/api/client";

const RESOURCE = "manager/subjects";

function isFile(value) {
  return value instanceof File || value instanceof Blob;
}

function toFormData(payload = {}) {
  const fd = new FormData();
  if (payload.name != null && payload.name !== "") {
    fd.append("name", String(payload.name).trim());
  }
  if (payload.academic_year != null && payload.academic_year !== "") {
    fd.append("academic_year", String(payload.academic_year));
  }
  if (isFile(payload.image)) {
    fd.append("image", payload.image);
  }
  return fd;
}

export const managerLessonsApi = {
  async list(params = {}) {
    const { data } = await api.get(RESOURCE, { params });
    return data;
  },

  async create(payload) {
    const { data } = await api.post(RESOURCE, toFormData(payload));
    return data;
  },

  async update(id, payload) {
    const fd = toFormData(payload);
    fd.append("_method", "PUT");
    const { data } = await api.post(`${RESOURCE}/${id}`, fd);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`${RESOURCE}/${id}`);
    return data;
  },
};
