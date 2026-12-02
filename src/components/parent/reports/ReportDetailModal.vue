<template>
  <BaseModal :model-value="open" @update:model-value="$emit('close')" content-class="px-[16px] pt-[14px] pb-[16px]"
    size="lg">
    <div class="flex flex-col max-h-[90vh]" v-if="report">
      <!-- Header -->
      <div class="flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h3 class="text-lg font-extrabold text-gray-900">{{ report.task_title }}</h3>
          <p class="text-sm text-gray-500">
            {{ report.student?.name || report.student_name }} | {{ report.recorded_by }}
          </p>
        </div>
        <button @click="$emit('close')" class="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
          <XIcon class="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <!-- Content -->
      <div class="flex-1 overflow-y-auto py-4 space-y-4">
        <!-- Status & Info -->
        <div class="flex items-center gap-3 flex-wrap">
          <span class="text-xs px-3 py-1 rounded-full font-medium" :class="getStatusClass(report.task_status)">
            {{ report.task_status_label }}
          </span>
          <span class="text-xs text-gray-400">|</span>
          <span class="text-xs text-gray-500">
            {{ report.task_type_label }}
          </span>
          <span class="text-xs text-gray-400">|</span>
          <span class="text-xs text-gray-500">
            ثبت شده در {{ report.time_ago }}
          </span>
        </div>

        <!-- Description -->
        <div v-if="report.description" class="bg-gray-50 rounded-xl p-4">
          <p class="text-sm text-gray-700 whitespace-pre-wrap">{{ report.description }}</p>
        </div>

        <!-- Evaluations -->
        <div>
          <h4 class="font-bold text-gray-800 mb-3">📊 معیارهای ارزیابی</h4>
          <div class="space-y-2">
            <div v-for="evalItem in report.evaluations" :key="evalItem.id"
              class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                :style="{ backgroundColor: evalItem.color + '20', color: evalItem.color }">
                {{ evalItem.icon || '📌' }}
              </div>
              <div class="flex-1">
                <p class="text-sm font-medium text-gray-800">{{ evalItem.criterion_name }}</p>
                <p class="text-xs text-gray-500">{{ evalItem.criterion_type_label }}</p>
              </div>
              <div class="flex items-center gap-2">
                <div class="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div class="h-full rounded-full transition-all duration-500" :style="{
                    width: `${evalItem.percentage}%`,
                    backgroundColor: evalItem.color || '#6B7280'
                  }" />
                </div>
                <span class="text-sm font-bold" :style="{ color: evalItem.color || '#6B7280' }">
                  {{ evalItem.score }}/{{ evalItem.max_score }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistics -->
        <div class="grid grid-cols-3 gap-3">
          <div class="bg-green-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-green-700">{{ report.statistics?.percentage || 0 }}%</p>
            <p class="text-xs text-green-600">درصد کلی</p>
          </div>
          <div class="bg-blue-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-blue-700">{{ report.statistics?.evaluations_count || 0 }}</p>
            <p class="text-xs text-blue-600">تعداد معیارها</p>
          </div>
          <div class="bg-purple-50 rounded-lg p-3 text-center">
            <p class="text-2xl font-bold text-purple-700">{{ report.statistics?.total_score || 0 }}</p>
            <p class="text-xs text-purple-600">مجموع نمرات</p>
          </div>
        </div>

        <!-- Messages -->
        <div>
          <div class="flex items-center justify-between mb-3">
            <h4 class="font-bold text-gray-800">💬 پیام‌ها</h4>
            <button @click="handleChat"
              class="text-xs px-3 py-1.5 rounded-lg bg-brand-100 text-brand-700 hover:bg-brand-200 transition-colors flex items-center gap-1">
              رفتن به گفتگو
              <span v-if="report.unread_messages_count > 0"
                class="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] inline-flex items-center justify-center">
                {{ report.unread_messages_count }}
              </span>
            </button>
          </div>
          <div v-if="!report.messages?.length" class="text-sm text-gray-400 text-center py-4">
            هنوز پیامی در این گفتگو ارسال نشده است
          </div>
          <div v-else class="space-y-2 max-h-[200px] overflow-y-auto">
            <div v-for="message in report.messages" :key="message.id" class="p-2 rounded-lg"
              :class="message.from_user_id === report.recorded_by_id ? 'bg-blue-50' : 'bg-gray-50'">
              <div class="flex items-center justify-between">
                <span class="text-xs font-medium text-gray-700">
                  {{ message.from_user }}
                  <span class="text-xs text-gray-400">
                    ({{ message.from_user_role === 'teacher' ? 'معلم' : 'والد' }})
                  </span>
                </span>
                <span class="text-[10px] text-gray-400">{{ message.time_ago }}</span>
              </div>
              <p class="text-sm text-gray-800 mt-0.5">{{ message.message }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BaseModal>
</template>

<script setup>
import BaseModal from "@/components/common/BaseModal.vue";
import XIcon from "@/assets/icons/x-circle.svg?component";

// ============ Props ============
const props = defineProps({
  open: {
    type: Boolean,
    default: false
  },
  report: {
    type: Object,
    default: null,
    validator: (value) => {
      if (!value) return true;
      return typeof value === 'object' && value !== null;
    }
  }
});

// ============ Emits ============
const emit = defineEmits(['close', 'chat']);

// ============ Methods ============
function getStatusClass(status) {
  const classes = {
    todo: 'bg-gray-100 text-gray-700',
    doing: 'bg-yellow-100 text-yellow-700',
    done: 'bg-green-100 text-green-700',
    closed: 'bg-blue-100 text-blue-700'
  };
  return classes[status] || 'bg-gray-100 text-gray-700';
}

function handleChat() {
  if (!props.report) return;
  emit('chat', props.report.id, props.report.recorded_by_id, props.report.student?.id || props.report.student_id);
}
</script>