// src/api/manager/traits.api.js
import api from "@/api/client";

export const managerTraitsApi = {
  async list(params = {}) {
    const { data } = await api.get("manager/traits", { params });
    return data;
  },

  async getById(id) {
    const { data } = await api.get(`manager/traits/${id}`);
    return data;
  },

  async create(payload) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, String(value));
        }
      }
    });

    const { data } = await api.post("manager/traits", formData);
    return data;
  },

  async update(id, payload) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, String(value));
        }
      }
    });
    formData.append("_method", "PUT");

    const { data } = await api.post(`manager/traits/${id}`, formData);
    return data;
  },

  async remove(id) {
    const { data } = await api.delete(`manager/traits/${id}`);
    return data;
  },

  async getColorPalette() {
    const { data } = await api.get("manager/traits/colors/palette");
    return data;
  },
};
