import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { chatApi } from "@/api/chat.api";
import { toast } from "vue3-toastify";

export const useChatStore = defineStore("chat", () => {
  // ============ State ============
  const conversations = ref([]);
  const currentMessages = ref([]);
  const currentTaskResultId = ref(null);
  const currentOtherUser = ref(null);
  const currentStudent = ref(null);
  const loading = ref(false);
  const sending = ref(false);
  const unreadCount = ref(0);
  const isPolling = ref(false);
  const lastPollTime = ref(null);

  // ============ Computed ============
  const hasConversations = computed(() => conversations.value.length > 0);
  const hasMessages = computed(() => currentMessages.value.length > 0);

  const conversationsWithUnread = computed(() => {
    return conversations.value.filter(c => c.has_unread);
  });

  const sortedConversations = computed(() => {
    return [...conversations.value].sort((a, b) => {
      if (a.has_unread && !b.has_unread) return -1;
      if (!a.has_unread && b.has_unread) return 1;
      return new Date(b.created_at) - new Date(a.created_at);
    });
  });

  // ============ Actions ============
  async function fetchConversations(showLoading = true) {
    if (showLoading) loading.value = true;
    try {
      const data = await chatApi.getConversations();
      conversations.value = data || [];
    } catch (err) {
      console.error("fetchConversations error:", err);
      conversations.value = [];
    } finally {
      if (showLoading) loading.value = false;
    }
  }

  async function fetchMessages(taskResultId, showLoading = true) {
    if (showLoading) loading.value = true;
    try {
      const data = await chatApi.getMessages(taskResultId);
      currentTaskResultId.value = taskResultId;
      currentMessages.value = data.messages || [];
      currentOtherUser.value = data.other_user || null;
      currentStudent.value = data.student || null;
      
      await fetchUnreadCount();
      return data;
    } catch (err) {
      console.error("fetchMessages error:", err);
      if (showLoading) toast.error(err?.response?.data?.message || "خطا در دریافت پیام‌ها");
      return null;
    } finally {
      if (showLoading) loading.value = false;
    }
  }

  async function sendMessage(taskResultId, toUserId, message) {
    if (!message.trim()) {
      toast.warning("لطفاً متن پیام را وارد کنید");
      return null;
    }

    sending.value = true;
    try {
      const data = await chatApi.sendMessage({
        task_result_id: taskResultId,
        to_user_id: toUserId,
        message: message.trim()
      });

      if (data) {
        currentMessages.value.push(data);
        
        const convIndex = conversations.value.findIndex(c => c.task_result_id === taskResultId);
        if (convIndex !== -1) {
          conversations.value[convIndex].last_message = {
            id: data.id,
            message: data.message,
            from_user_id: data.from_user_id,
            is_from_me: true,
            created_at: data.created_at,
            time_ago: data.time_ago
          };
          conversations.value[convIndex].created_at = data.created_at;
          // اگر پیام جدید ارسال شد، unread_count را صفر کن (چون خودش ارسال کرده)
          conversations.value[convIndex].unread_count = 0;
          conversations.value[convIndex].has_unread = false;
        }
      }

      return data;
    } catch (err) {
      console.error("sendMessage error:", err);
      toast.error(err?.response?.data?.message || "خطا در ارسال پیام");
      return null;
    } finally {
      sending.value = false;
    }
  }

  async function fetchUnreadCount() {
    try {
      const data = await chatApi.getUnreadCount();
      unreadCount.value = data?.unread_count || 0;
    } catch (err) {
      console.error("fetchUnreadCount error:", err);
    }
  }

  async function markConversationAsRead(taskResultId) {
    try {
      await chatApi.markConversationAsRead(taskResultId);
      
      const conv = conversations.value.find(c => c.task_result_id === taskResultId);
      if (conv) {
        conv.unread_count = 0;
        conv.has_unread = false;
      }
      
      await fetchUnreadCount();
    } catch (err) {
      console.error("markConversationAsRead error:", err);
    }
  }

  // ============ Polling ============
  async function pollUpdates() {
    if (isPolling.value) return;
    
    isPolling.value = true;
    try {
      // فقط اگر مکالمه‌ای باز است، پیام‌ها را بروزرسانی کن
      if (currentTaskResultId.value) {
        await fetchMessages(currentTaskResultId.value, false);
      }
      
      // همیشه لیست مکالمات و تعداد خوانده نشده را بروزرسانی کن
      await fetchConversations(false);
      await fetchUnreadCount();
      
      lastPollTime.value = Date.now();
    } catch (err) {
      console.error("pollUpdates error:", err);
    } finally {
      isPolling.value = false;
    }
  }

  function clearCurrentChat() {
    currentMessages.value = [];
    currentTaskResultId.value = null;
    currentOtherUser.value = null;
    currentStudent.value = null;
  }

  return {
    // State
    conversations,
    currentMessages,
    currentTaskResultId,
    currentOtherUser,
    currentStudent,
    loading,
    sending,
    unreadCount,
    isPolling,
    lastPollTime,

    // Computed
    hasConversations,
    hasMessages,
    conversationsWithUnread,
    sortedConversations,

    // Actions
    fetchConversations,
    fetchMessages,
    sendMessage,
    fetchUnreadCount,
    markConversationAsRead,
    clearCurrentChat,
    pollUpdates
  };
});