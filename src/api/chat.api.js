import api from "@/api/client";

export const chatApi = {
  // GET /chat/conversations
  async getConversations() {
    const { data } = await api.get("chat/conversations");
    return data?.data ?? data;
  },

  // GET /chat/messages/:taskResultId
  async getMessages(taskResultId) {
    const { data } = await api.get(`chat/messages/${taskResultId}`);
    return data?.data ?? data;
  },

  // POST /chat/send
  async sendMessage(payload) {
    const { data } = await api.post("chat/send", payload);
    return data;
  },

  // GET /chat/unread-count
  async getUnreadCount() {
    const { data } = await api.get("chat/unread-count");
    return data?.data ?? data;
  },

  // POST /chat/conversations/:taskResultId/read
  async markConversationAsRead(taskResultId) {
    const { data } = await api.post(`chat/conversations/${taskResultId}/read`);
    return data;
  }
};