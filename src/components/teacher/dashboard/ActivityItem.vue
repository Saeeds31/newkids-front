<template>
  <div class="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
    <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm flex-shrink-0">
      {{ getActivityIcon() }}
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm text-gray-700 line-clamp-2">{{ activity.description || 'بدون توضیحات' }}</p>
      <div class="flex items-center gap-3 mt-0.5">
        <span class="text-xs text-gray-400">{{ activity.time_ago || formatTime(activity.created_at) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  activity: { type: Object, required: true }
});

function getActivityIcon() {
  const icons = {
    store_task: '➕',
    update_task: '✏️',
    delete_task: '🗑️',
    login: '🔑',
    logout: '🚪',
    store_results: '📋',
    update_status: '✅'
  };
  return icons[props.activity.action] || '📌';
}

function formatTime(date) {
  if (!date) return '';
  const d = new Date(date);
  const diff = Date.now() - d.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'لحظاتی پیش';
  if (minutes < 60) return `${minutes} دقیقه پیش`;
  if (hours < 24) return `${hours} ساعت پیش`;
  if (days < 7) return `${days} روز پیش`;
  return d.toLocaleDateString('fa-IR');
}
</script>