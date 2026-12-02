import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { notificationsApi } from "@/api/notifications.api";

export const useNotificationsStore = defineStore("notifications", () => {
  const notifications = ref([]);
  const unreadCount = ref(0);
  const loading = ref(false);
  const error = ref(null);

  const hasUnread = computed(() => unreadCount.value > 0);

  const unreadNotifications = computed(() => 
    notifications.value.filter(n => !n.seen)
  );

  const readNotifications = computed(() => 
    notifications.value.filter(n => n.seen)
  );

  async function fetchNotifications() {
    loading.value = true;
    error.value = null;
    
    try {
      const data = await notificationsApi.list();
      notifications.value = data;
      // محاسبه تعداد خوانده نشده از لیست
      unreadCount.value = data.filter(n => !n.seen).length;
    } catch (err) {
      console.error("fetchNotifications error:", err);
      error.value = err?.response?.data?.message || "خطا در دریافت اعلان‌ها";
      notifications.value = [];
    } finally {
      loading.value = false;
    }
  }

  async function fetchUnreadCount() {
    try {
      const count = await notificationsApi.getUnreadCount();
      unreadCount.value = count;
    } catch (err) {
      console.error("fetchUnreadCount error:", err);
    }
  }

  async function markAsRead(id) {
    try {
      await notificationsApi.markAsRead(id);
      
      // بروزرسانی محلی
      const notification = notifications.value.find(n => n.id === id);
      if (notification) {
        notification.seen = true;
        unreadCount.value = Math.max(0, unreadCount.value - 1);
      }
    } catch (err) {
      console.error("markAsRead error:", err);
      throw err;
    }
  }

  async function markAllAsRead() {
    const unreadIds = unreadNotifications.value.map(n => n.id);
    
    if (unreadIds.length === 0) return;
    
    try {
      await notificationsApi.markManyAsRead(unreadIds);
      
      // بروزرسانی محلی
      notifications.value = notifications.value.map(n => ({
        ...n,
        seen: true
      }));
      unreadCount.value = 0;
    } catch (err) {
      console.error("markAllAsRead error:", err);
      throw err;
    }
  }

  function clearNotifications() {
    notifications.value = [];
    unreadCount.value = 0;
  }

  return {
    // State
    notifications,
    unreadCount,
    loading,
    error,
    
    // Computed
    hasUnread,
    unreadNotifications,
    readNotifications,
    
    // Actions
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
    clearNotifications
  };
});