<!-- src/components/common/NotificationsDropdown.vue -->
<template>
    <div class="relative" ref="dropdownRef">
        <!-- دکمه زنگوله -->
        <button @click="toggleDropdown"
            class="relative h-9 w-9 rounded-full bg-gray-100 hover:bg-gray-200 transition grid place-items-center"
            :class="{ 'ring-2 ring-amber-400 ring-offset-2': store.hasUnread }">
            <BellIcon class="h-5 w-5 text-gray-600" />

            <!-- نشانگر تعداد -->
            <span v-if="store.hasUnread"
                class="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {{ store.unreadCount > 99 ? '99+' : store.unreadCount }}
            </span>
        </button>

        <!-- Dropdown -->
        <transition enter-active-class="transition duration-200 ease-out"
            enter-from-class="opacity-0 scale-95 -translate-y-2" enter-to-class="opacity-100 scale-100 translate-y-0"
            leave-active-class="transition duration-150 ease-in" leave-from-class="opacity-100 scale-100 translate-y-0"
            leave-to-class="opacity-0 scale-95 -translate-y-2">
            <div v-if="isOpen"
                class="absolute left-0 top-full mt-2 w-[380px] max-h-[480px] bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <!-- Header -->
                <div class="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <h4 class="text-sm font-bold text-gray-900">اعلان‌ها</h4>
                    <div class="flex items-center gap-2">

                        <span class="text-xs text-gray-400">
                            {{ store.unreadCount }} خوانده نشده
                        </span>
                    </div>
                </div>

                <!-- Loading -->
                <div v-if="store.loading" class="p-8 text-center">
                    <div
                        class="inline-block w-6 h-6 border-2 border-brand-300 border-t-transparent rounded-full animate-spin" />
                    <p class="text-xs text-gray-400 mt-2">در حال دریافت...</p>
                </div>

                <!-- Error -->
                <div v-else-if="store.error" class="p-4 text-center text-red-500 text-sm">
                    {{ store.error }}
                </div>

                <!-- Empty -->
                <div v-else-if="store.notifications.length === 0" class="p-8 text-center">
                    <BellIcon class="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p class="text-sm text-gray-500">هیچ اعلانی وجود ندارد</p>
                </div>

                <!-- List -->
                <div v-else class="max-h-[360px] overflow-y-auto divide-y divide-gray-50">
                    <div v-for="notification in store.notifications" :key="notification.id"
                        @click="handleNotificationClick(notification)"
                        class="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors group"
                        :class="!notification.seen ? 'bg-amber-50/30' : ''">
                        <div class="flex items-start gap-3">
                            <!-- آیکون -->
                            <div class="flex-shrink-0 mt-0.5">
                                <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                                    :class="!notification.seen ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-500'">
                                    {{ getNotificationIcon(notification) }}
                                </div>
                            </div>

                            <!-- محتوا -->
                            <div class="flex-1 min-w-0">
                                <div class="flex items-start justify-between gap-2">
                                    <p class="text-sm font-medium text-gray-900 line-clamp-1">
                                        {{ notification.title }}
                                    </p>
                                    <span class="text-[10px] text-gray-400 flex-shrink-0">
                                        {{ formatTime(notification.created_at) }}
                                    </span>
                                </div>
                                <p class="text-xs text-gray-600 line-clamp-2 mt-0.5">
                                    {{ notification.message }}
                                </p>

                                <!-- Extra data -->
                                <div v-if="notification.extra_data?.maker" class="mt-1">
                                    <span class="text-[10px] text-gray-400">
                                        توسط: {{ notification.extra_data.maker }}
                                    </span>
                                </div>
                            </div>

                            <!-- نشانگر خوانده نشده -->
                            <div v-if="!notification.seen" class="flex-shrink-0 mt-1">
                                <span class="block w-2 h-2 rounded-full bg-amber-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Footer -->
                <div v-if="store.notifications.length > 0" class="px-4 py-2 border-t border-gray-100 text-center">
                    <button @click="handleMarkAllRead"
                        class="text-xs text-brand-500 hover:text-brand-700 font-medium transition-colors">
                        خواندن همه اعلان‌ها
                    </button>
                </div>
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useNotificationsStore } from "@/stores/notifications";
import BellIcon from "@/assets/icons/tabler-icon-bell.svg?component";

const emit = defineEmits(['notificationClick', 'viewAll']);

const store = useNotificationsStore();
const isOpen = ref(false);
const dropdownRef = ref(null);

const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
    if (isOpen.value) {
        store.fetchNotifications();
    }
};

const closeDropdown = () => {
    isOpen.value = false;
};

const handleNotificationClick = async (notification) => {
    if (!notification.seen) {
        await store.markAsRead(notification.id);
    }
    emit('notificationClick', notification);
    closeDropdown();
};

const handleMarkAllRead = async () => {
    await store.markAllAsRead();
    closeDropdown();

};

const handleViewAll = () => {
    emit('viewAll');
    closeDropdown();
};

const formatTime = (date) => {
    if (!date) return '';
    const diff = Date.now() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'لحظاتی پیش';
    if (minutes < 60) return `${minutes} دقیقه پیش`;
    if (hours < 24) return `${hours} ساعت پیش`;
    if (days < 7) return `${days} روز پیش`;
    return new Date(date).toLocaleDateString('fa-IR');
};

const getNotificationIcon = (notification) => {
    const key = notification.permission_key || '';
    if (key.includes('task')) return '📋';
    if (key.includes('class')) return '🏫';
    if (key.includes('teacher')) return '👨‍🏫';
    if (key.includes('student')) return '👦';
    if (key.includes('schedule')) return '📅';
    if (key.includes('message')) return '💬';
    return '🔔';
};

// Click outside
const handleClickOutside = (e) => {
    if (dropdownRef.value && !dropdownRef.value.contains(e.target)) {
        closeDropdown();
    }
};

onMounted(() => {
    document.addEventListener('click', handleClickOutside);
    // دریافت تعداد خوانده نشده در پس‌زمینه
    store.fetchUnreadCount();
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});

// هر 60 ثانیه یکبار تعداد را بروزرسانی کن
let interval = setInterval(() => {
    store.fetchUnreadCount();
}, 60000);

onUnmounted(() => {
    clearInterval(interval);
});
</script>

<style scoped>
.line-clamp-1 {
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0.7;
    }
}
</style>