import api from "@/api/client";

function isFile(value) {
  return value instanceof File || value instanceof Blob;
}

function toFormData(payload = {}) {
  const fd = new FormData();

  // فیلدهای مجاز برای ارسال
  const allowed = [
    "first_name",
    "last_name",
    "mobile",
    "password",
    "password_confirmation",
    "avatar",
    "is_active",
    "national_code",
    "education",
    "education_field",
    "job_history",
    "expertise_ids"
  ];

  allowed.forEach((key) => {
    const value = payload[key];

    // مقادیر خالی/نامعتبر ارسال نشوند
    if (value === null || value === undefined) return;

    if (key === "avatar") {
      if (isFile(value)) fd.append("avatar", value);
      return;
    }

    if (key === "expertise_ids") {
      if (Array.isArray(value) && value.length > 0) {
        value.forEach((id) => fd.append("expertise_ids[]", id));
      }
      return;
    }

    if (key === "is_active") {
      fd.append(key, value ? "1" : "0");
      return;
    }

    fd.append(key, String(value));
  });

  return fd;
}

function logFormData(title, fd) {
  console.group(title);
  for (const [k, v] of fd.entries()) {
    if (v instanceof File) {
      console.log(`${k}: File(name=${v.name}, size=${v.size}, type=${v.type})`);
    } else {
      console.log(`${k}:`, v);
    }
  }
  console.groupEnd();
}

export const managerTeachersApi = {
  // GET /v1/manager/teachers
  async list(params = {}) {
    const { data } = await api.get("v1/manager/teachers", { params });
    return data?.data ?? data ?? [];
  },

  // GET /v1/manager/teachers/:id
  async getById(id) {
    const { data } = await api.get(`v1/manager/teachers/${id}`);
    return data?.data ?? data;
  },

  // POST /v1/manager/teachers
  async create(payload) {
    const formData = toFormData(payload);

    // Debug
    logFormData("CREATE /v1/manager/teachers payload", formData);

    const { data } = await api.post("v1/manager/teachers", formData);
    console.log("CREATE /v1/manager/teachers response:", data);
    return data;
  },

  // UPDATE (method spoofing)
  async update(id, payload) {
    const formData = toFormData(payload);
    formData.append("_method", "PUT");

    // Debug
    logFormData(`UPDATE /v1/manager/teachers/${id} payload`, formData);

    const { data } = await api.post(`v1/manager/teachers/${id}`, formData);
    console.log(`UPDATE /v1/manager/teachers/${id} response:`, data);
    return data;
  },

  // DELETE /v1/manager/teachers/:id
  async remove(id) {
    const { data } = await api.delete(`v1/manager/teachers/${id}`);
    return data;
  },

  // PATCH /v1/manager/teachers/:id/toggle-active
  async toggleActive(id) {
    const { data } = await api.post(`v1/manager/teachers/${id}/toggle-active`);
    return data;
  }
};