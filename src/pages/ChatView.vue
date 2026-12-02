<template>
  <div class="h-[calc(100vh-10vh)] bg-gray-50 overflow-hidden">
    <div class="flex h-full max-w-7xl mx-auto relative">
      <!-- ========== سایدبار: لیست مکالمات ========== -->
      <div 
        class="w-full md:w-80 lg:w-96 bg-white border-l border-gray-200 flex flex-col absolute md:relative inset-0 z-20 transition-transform duration-300 ease-in-out"
        :class="[
          isMobile ? (showConversations ? 'translate-x-0' : '-translate-x-full') : 'relative translate-x-0'
        ]"
      >
        <!-- Header -->
        <div class="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <h2 class="text-lg font-extrabold text-gray-900 flex items-center gap-2">
            💬 پیام‌ها
            <span v-if="store.unreadCount > 0" class="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
              {{ store.unreadCount }}
            </span>
          </h2>
        </div>

        <!-- Search -->
        <div class="p-3 border-b border-gray-100 bg-white">
          <input 
            v-model="searchQuery" 
            type="text"
            class="w-full h-9 rounded-full border border-gray-200 bg-gray-50 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
            placeholder="جستجو در مکالمات..."
          />
        </div>

        <!-- List -->
        <div class="flex-1 overflow-y-auto bg-white">
          <div v-if="store.loading && !initialLoaded" class="p-4 text-center">
            <div class="inline-block w-6 h-6 border-2 border-brand-300 border-t-transparent rounded-full animate-spin" />
          </div>

          <div v-else-if="!store.hasConversations" class="p-8 text-center">
            <span class="text-4xl">📭</span>
            <p class="text-gray-400 mt-2 text-sm">هیچ مکالمه‌ای وجود ندارد</p>
          </div>

          <div v-else>
            <ConversationItem 
              v-for="conv in filteredConversations" 
              :key="conv.task_result_id"
              :conversation="conv" 
              :active="conv.task_result_id === store.currentTaskResultId"
              @click="selectConversation(conv.task_result_id)"
            />
          </div>
        </div>
      </div>

      <!-- ========== صفحه چت ========== -->
      <div 
        class="flex-1 flex flex-col bg-white w-full md:w-auto transition-transform duration-300 ease-in-out"
        :class="[
          isMobile ? (showConversations ? 'translate-x-full' : 'translate-x-0') : ''
        ]"
        :style="{
          transform: isMobile ? (showConversations ? 'translateX(100%)' : 'translateX(0)') : 'none'
        }"
      >
        <!-- Header چت -->
        <div v-if="store.currentTaskResultId" class="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <div class="flex items-center gap-3 min-w-0">
            <!-- دکمه برگشت به لیست (فقط موبایل) -->
            <button 
              v-if="isMobile"
              @click="goBackToConversations"
              class="p-1.5 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
            >
              <ChevronRightIcon class="w-5 h-5 text-gray-600" />
            </button>
            <div class="w-2 h-8 rounded-full flex-shrink-0" :style="{ backgroundColor: currentTaskColor || '#6B7280' }" />
            <div class="min-w-0">
              <p class="font-bold text-gray-900 text-sm truncate">{{ currentTaskTitle }}</p>
              <p class="text-xs text-gray-500 truncate">
                {{ store.currentStudent?.name }}
              </p>
            </div>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0">
            <span v-if="store.isPolling" class="text-xs text-gray-400 hidden sm:inline">
              <span class="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse mr-1"></span>
            </span>
          </div>
        </div>

        <!-- Header خالی (وقتی مکالمه‌ای انتخاب نشده) -->
        <div v-else class="p-4 border-b border-gray-200 bg-white">
          <div class="flex items-center gap-3">
            <h2 class="text-lg font-extrabold text-gray-900">💬 پیام‌ها</h2>
          </div>
        </div>

        <!-- پیام‌ها -->
        <div v-if="store.currentTaskResultId" ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50">
          <div v-if="store.loading && !initialLoaded" class="text-center py-8">
            <div class="inline-block w-6 h-6 border-2 border-brand-300 border-t-transparent rounded-full animate-spin" />
          </div>

          <div v-else-if="!store.hasMessages" class="text-center py-12">
            <span class="text-4xl">💬</span>
            <p class="text-gray-400 mt-2">هنوز پیامی ارسال نشده است</p>
            <p class="text-xs text-gray-300 mt-1">اولین پیام را ارسال کنید</p>
          </div>

          <div v-else>
            <ChatMessage 
              v-for="msg in store.currentMessages" 
              :key="msg.id" 
              :message="msg"
              :is-me="msg.is_from_me" 
              :is-intro="msg.is_intro" 
            />
          </div>
        </div>

        <!-- حالت خالی (وقتی مکالمه‌ای انتخاب نشده) -->
        <div v-else class="flex-1 flex items-center justify-center p-4 bg-gray-50">
          <div class="text-center">
            <span class="text-6xl">💬</span>
            <h3 class="text-xl font-bold text-gray-800 mt-4">یک مکالمه را انتخاب کنید</h3>
            <p class="text-gray-400 text-sm mt-1">برای شروع گفتگو، روی یکی از مکالمات کلیک کنید</p>
            <button 
              v-if="isMobile"
              @click="showConversations = true"
              class="mt-4 text-brand-500 hover:text-brand-700 font-medium flex items-center gap-2 mx-auto"
            >
              <ChevronRightIcon class="w-5 h-5" />
              مشاهده مکالمات
            </button>
          </div>
        </div>

        <!-- Input -->
        <div v-if="store.currentTaskResultId" class="p-4 border-t border-gray-200 bg-white">
          <div class="flex items-center gap-2">
            <input 
              v-model="newMessage" 
              type="text"
              class="flex-1 h-10 rounded-full border border-gray-200 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
              placeholder="پیام خود را بنویسید..." 
              @keyup.enter="handleSendMessage"
            />
            <button 
              @click="handleSendMessage" 
              :disabled="!newMessage.trim() || store.sending"
              class="h-10 w-10 rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center flex-shrink-0"
            >
              <span v-if="store.sending" class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span v-else>➤</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted, onBeforeUnmount } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useChatStore } from "@/stores/chat";
import ConversationItem from "@/components/chat/ConversationItem.vue";
import ChatMessage from "@/components/chat/ChatMessage.vue";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg?component";

const route = useRoute();
const router = useRouter();
const store = useChatStore();

// ============ State ============
const searchQuery = ref('');
const newMessage = ref('');
const messagesContainer = ref(null);
const initialLoaded = ref(false);
const showConversations = ref(true); // true = لیست مکالمات, false = صفحه چت
const isMobile = ref(false);
let pollingInterval = null;
let POLLING_INTERVAL_MS = 20000;

// ============ Detection ============
function checkMobile() {
  const wasMobile = isMobile.value;
  isMobile.value = window.innerWidth < 768;
  
  // اگر از موبایل به دسکتاپ رفتیم، هر دو صفحه را نشان بده
  if (!isMobile.value && wasMobile) {
    showConversations.value = true;
  }
  
  // اگر در موبایل هستیم و مکالمه‌ای باز است، لیست را مخفی کن
  if (isMobile.value && store.currentTaskResultId) {
    showConversations.value = false;
  }
}

// ============ Navigation ============
function goToConversations() {
  if (isMobile.value) {
    showConversations.value = true;
  }
}

function goBackToConversations() {
  if (isMobile.value) {
    showConversations.value = true;
    // پاک کردن مکالمه فعلی
    store.clearCurrentChat();
    // بروزرسانی URL بدون پارامتر
  }
}

// ============ Computed ============
const filteredConversations = computed(() => {
  if (!searchQuery.value.trim()) return store.sortedConversations;
  const q = searchQuery.value.toLowerCase();
  return store.sortedConversations.filter(conv =>
    conv.student?.name?.toLowerCase().includes(q) ||
    conv.task_title?.toLowerCase().includes(q) ||
    conv.other_user?.name?.toLowerCase().includes(q)
  );
});

const currentTaskTitle = computed(() => {
  const conv = store.conversations.find(c => c.task_result_id === store.currentTaskResultId);
  return conv?.task_title || 'بدون عنوان';
});

const currentTaskColor = computed(() => {
  const conv = store.conversations.find(c => c.task_result_id === store.currentTaskResultId);
  return conv?.task_color || '#6B7280';
});

// ============ Methods ============
async function selectConversation(taskResultId) {
  await store.fetchMessages(taskResultId, true);
  await store.markConversationAsRead(taskResultId);
  initialLoaded.value = true;
  
  await nextTick();
  scrollToBottom();
}

async function handleSendMessage() {
  if (!newMessage.value.trim() || !store.currentTaskResultId || !store.currentOtherUser) return;

  const result = await store.sendMessage(
    store.currentTaskResultId,
    store.currentOtherUser.id,
    newMessage.value
  );

  if (result) {
    newMessage.value = '';
    await nextTick();
    scrollToBottom();
  }
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  });
}

function goToReport() {
  if (store.currentTaskResultId) {
    router.push(`/parent/reports/${store.currentTaskResultId}`);
  }
}

// ============ Polling ============
function startPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
  }

  setTimeout(() => {
    store.pollUpdates();
  }, 5000);

  pollingInterval = setInterval(() => {
    store.pollUpdates();
  }, POLLING_INTERVAL_MS);
}

function stopPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
  }
}

// ============ Lifecycle ============
onMounted(async () => {
  checkMobile();
  window.addEventListener('resize', checkMobile);

  await store.fetchConversations(true);
  await store.fetchUnreadCount();
  initialLoaded.value = true;

  // اگر task_result_id در query وجود داشت، آن را باز کن
  const taskResultId = route.query.report_id;
  if (taskResultId) {
    await selectConversation(parseInt(taskResultId));
  } else {
    // اگر در موبایل هستیم و مکالمه‌ای انتخاب نشده، لیست را نشان بده
    if (isMobile.value) {
      showConversations.value = true;
    }
  }

  startPolling();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkMobile);
});

onUnmounted(() => {
  stopPolling();
});

// ============ Watchers ============
watch(() => store.currentMessages.length, () => {
  if (store.loading) return;
  scrollToBottom();
}, { flush: 'post' });

// وقتی در موبایل مکالمه‌ای انتخاب شد، لیست مخفی شود
watch(() => store.currentTaskResultId, (newVal) => {
  if (isMobile.value) {
    if (newVal) {
      showConversations.value = false;
    } else {
      showConversations.value = true;
    }
  }
});

// وقتی در موبایل از دسکتاپ به موبایل تغییر می‌کند
watch(isMobile, (newVal, oldVal) => {
  if (newVal && !oldVal) {
    // از دسکتاپ به موبایل
    if (store.currentTaskResultId) {
      showConversations.value = false;
    } else {
      showConversations.value = true;
    }
  }
});
</script>

<style scoped>
/* Transition برای صفحات در موبایل */
@media (max-width: 767px) {
  .page-transition {
    transition: transform 0.3s ease-in-out;
  }
}
</style>