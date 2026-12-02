import api from "@/api/client";

export const notificationsApi = {
  // GET /manager/notifications
  async list() {
    const { data } = await api.get("manager/notifications");
    return data?.data ?? data ?? [];
  },

  // GET /manager/notifications/unread-count
  async getUnreadCount() {
    const { data } = await api.get("manager/notifications-unread-count");
    return data?.unread ?? 0;
  },

  // GET /manager/notifications/:id/as-read
  async markAsRead(id) {
    const { data } = await api.get(`manager/notifications/${id}/as-read`);
    return data;
  },

  // POST /manager/notifications/mark-many-read
  async markManyAsRead(ids) {
    const { data } = await api.post("manager/notifications-mark-many-read", { ids });
    return data;
  }
};