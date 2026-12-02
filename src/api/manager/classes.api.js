import api from "@/api/client";

function isFile(value) {
  return value instanceof File || value instanceof Blob;
}

function toFormData(payload = {}) {
  const fd = new FormData();

  // فقط فیلدهای معتبر کلاس
  const allowed = ["name", "image", "grade_id", "academic_year"];

  allowed.forEach((key) => {
    const value = payload[key];

    // مقادیر خالی/نامعتبر ارسال نشوند
    if (value === null || value === undefined || value === "") return;

    if (key === "image") {
      // فقط فایل واقعی
      if (isFile(value)) fd.append("image", value);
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

export const managerClassesApi = {
  // GET /manager/classes -> بازگرداندن آرایه‌ی کلاس‌ها
  async list(params = {}) {
    const { data } = await api.get("manager/classes", { params });
    // سعی می‌کنیم در قالب‌های مختلف آرایه را استخراج کنیم
    const list = Array.isArray(data) ? data : (data?.data ?? data?.classes ?? []);
    return list;
  },

  // GET /manager/classes/:id
  async getById(id) {
    const { data } = await api.get(`manager/classes/${id}`);
    return data;
  },

  // POST /manager/classes
  async create(payload) {
    const formData = toFormData(payload);

    // Debug
    logFormData("CREATE /manager/classes payload", formData);

    const { data } = await api.post("manager/classes", formData);
    console.log("CREATE /manager/classes response:", data);
    return data;
  },

  // UPDATE (method spoofing)
  // POST /manager/classes/:id  +  _method=PUT
  async update(id, payload) {
    const formData = toFormData(payload);
    formData.append("_method", "PUT");

    // Debug
    logFormData(`UPDATE /manager/classes/${id} payload`, formData);

    const { data } = await api.post(`manager/classes/${id}`, formData);
    console.log(`UPDATE /manager/classes/${id} response:`, data);
    return data;
  },

  // DELETE /manager/classes/:id
  async remove(id) {
    const { data } = await api.delete(`manager/classes/${id}`);
    return data;
  },
};
