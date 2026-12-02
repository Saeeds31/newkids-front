// src/api/manager/students.api.js
import api from "@/api/client";

function hasFile(payload) {
  return Object.values(payload).some(
    (value) => value instanceof File || value instanceof Blob,
  );
}

function toFormData(payload) {
  const fd = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === null || value === undefined) return;

    if (value instanceof File || value instanceof Blob) {
      fd.append(key, value);
      return;
    }

    if (Array.isArray(value)) {
      value
        .filter((item) => item !== null && item !== undefined)
        .forEach((item, index) => {
          const k = `${key}[${index}]`;
          if (item instanceof File || item instanceof Blob) {
            fd.append(k, item);
          } else {
            fd.append(k, String(item));
          }
        });
      return;
    }

    if (typeof value === "boolean") {
      fd.append(key, value ? "1" : "0");
      return;
    }

    fd.append(key, String(value));
  });
  return fd;
}

export const managerStudentsApi = {
  // دریافت همه دانش‌آموزان با صفحه‌بندی
  async list(params = {}) {
    const { data } = await api.get("manager/students", { params });
    return data;
  },

  // دریافت دانش‌آموز بر اساس ID
  async getById(id) {
    const { data } = await api.get(`manager/students/${id}`);
    return data;
  },

  // ثبت دانش‌آموز جدید
  async create(payload) {
    if (hasFile(payload)) {
      const formData = toFormData(payload);
      const { data } = await api.post("manager/students", formData);
      return data;
    } else {
      const { data } = await api.post("manager/students", payload, {
        headers: { "Content-Type": "application/json" },
      });
      return data;
    }
  },

  // ویرایش دانش‌آموز
  async update(id, payload) {
    if (hasFile(payload)) {
      const formData = toFormData(payload);
      formData.append("_method", "PUT");
      const { data } = await api.post(`manager/students/${id}`, formData);
      return data;
    } else {
      payload._method = "PUT";
      const { data } = await api.post(`manager/students/${id}`, payload, {
        headers: { "Content-Type": "application/json" },
      });
      return data;
    }
  },

  // حذف دانش‌آموز
  async remove(id) {
    const { data } = await api.delete(`manager/students/${id}`);
    return data;
  },

  // دریافت دانش‌آموزان یک کلاس
  async getByClass(classId) {
    const { data } = await api.get(`manager/students/by-class/${classId}`);
    return data;
  },

  // جستجوی دانش‌آموزان
  async search(query) {
    const { data } = await api.get("manager/students/search", {
      params: { q: query },
    });
    return data;
  },

  // ذخیره اطلاعات اصلی دانش‌آموز
  async saveInfo(payload) {
    const { data } = await api.post("manager/student/info", payload);
    return data;
  },

  // ذخیره اطلاعات پزشکی
  async saveMedicalInfo(payload) {
    const { data } = await api.post(
      "manager/student/medical-information",
      payload,
    );
    return data;
  },

  // دریافت اطلاعات پزشکی
  async getMedicalInfo(studentId) {
    const { data } = await api.get(
      `manager/student/medical-information/${studentId}`,
    );
    return data;
  },

  // داروها
  async createDrug(payload) {
    const { data } = await api.post("manager/student/drug", payload);
    return data;
  },

  async updateDrug(id, payload) {
    const { data } = await api.put(`manager/student/drug/${id}`, payload);
    return data;
  },

  async deleteDrug(id) {
    const { data } = await api.delete(`manager/student/drug/${id}`);
    return data;
  },

  async getDrugs(studentId) {
    const { data } = await api.get(`manager/student/drug/${studentId}`);
    return data;
  },
};
