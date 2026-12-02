// src/api/manager/grades.api.js
import api from "@/api/client";

function toFormData(payload = {}) {
  const fd = new FormData();

  const allowed = ["name", "level"];
  allowed.forEach((key) => {
    const value = payload[key];
    if (value === null || value === undefined || value === "") return;
    fd.append(key, String(value));
  });

  return fd;
}

const BASE = "manager/grades";

export const managerGradesApi = {
  async list(params = {}) {
    const { data } = await api.get(BASE, { params });
    console.log("GET /manager/grades response:", data);
    return data;
  },

  async create(payload) {
    const formData = toFormData(payload);
    const { data } = await api.post(BASE, formData);
    console.log("POST /manager/grades response:", data);
    return data;
  },

  async update(id, payload) {
    const formData = toFormData(payload);
    const { data } = await api.put(`${BASE}/${id}`, formData);
    console.log(`PUT /manager/grades/${id} response:`, data);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`${BASE}/${id}`);
    console.log(`DELETE /manager/grades/${id} response:`, data);
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`${BASE}/${id}`);
    return data;
  },
};
