<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 class="text-2xl font-extrabold text-gray-900">وظایف من</h1>
          <p class="text-sm text-gray-500 mt-1">مشاهده و ثبت نتایج وظایف</p>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <StatCard
        label="کل وظایف"
        :value="store.statistics.total"
        icon="📋"
        color="blue"
        :loading="store.loading"
      />
      <StatCard
        label="انجام نشده"
        :value="store.statistics.todo"
        icon="⏳"
        color="gray"
        :loading="store.loading"
      />
      <StatCard
        label="در حال انجام"
        :value="store.statistics.doing"
        icon="🔄"
        color="yellow"
        :loading="store.loading"
      />
      <StatCard
        label="انجام شده"
        :value="store.statistics.done"
        icon="✅"
        color="green"
        :loading="store.loading"
      />
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
      <div class="flex items-center gap-3 flex-wrap">
        <!-- جستجو -->
        <div class="relative flex-1 min-w-[200px]">
          <input
            v-model="store.filters.search"
            type="text"
            class="w-full h-[40px] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
            placeholder="جستجوی وظیفه..."
            @keyup.enter="store.applyFilters()"
          />
          <SearchIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <!-- فیلتر وضعیت -->
        <select
          v-model="store.filters.status"
          class="h-[40px] rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="todo">انجام نشده</option>
          <option value="doing">در حال انجام</option>
          <option value="done">انجام شده</option>
        </select>

        <!-- فیلتر نوع -->
        <select
          v-model="store.filters.type"
          class="h-[40px] rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        >
          <option value="all">همه انواع</option>
          <option value="once">یکبار</option>
          <option value="routine">روتین</option>
        </select>

        <!-- فیلتر کلاس -->
        <select
          v-model="store.filters.class_id"
          class="h-[40px] rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        >
          <option :value="null">همه کلاس‌ها</option>
          <option v-for="cls in store.classes" :key="cls.id" :value="cls.id">
            {{ cls.name }}
          </option>
        </select>

        <button
          @click="store.applyFilters()"
          class="h-[40px] px-5 rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 font-bold transition-colors"
        >
          اعمال فیلتر
        </button>

        <button
          v-if="isFiltered"
          @click="store.resetFilters()"
          class="h-[40px] px-4 rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 transition-colors"
        >
          پاک کردن
        </button>
      </div>
    </div>

    <!-- Tasks List -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="p-5">
        <div v-if="store.loading" class="text-center py-12">
          <div class="inline-block w-8 h-8 border-3 border-brand-300 border-t-transparent rounded-full animate-spin" />
          <p class="text-gray-400 mt-2">در حال بارگذاری...</p>
        </div>

        <div v-else-if="store.tasks.length === 0" class="text-center py-12">
          <span class="text-5xl">📭</span>
          <p class="text-gray-400 mt-3">هیچ وظیفه‌ای یافت نشد</p>
        </div>

        <div v-else class="space-y-3">
          <TaskCard
            v-for="task in store.filteredTasks"
            :key="task.id"
            :task="task"
            @record="store.openRecording(task.id)"
            @view="viewTask"
          />
        </div>
      </div>
    </div>

    <!-- Recording Modal -->
    <TaskRecordingModal
      :open="store.recording.isOpen"
      @close="store.closeRecording"
    />
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useTeacherTasksStore } from "@/stores/teacher/tasks";
import StatCard from "@/components/teacher/tasks/StatCard.vue";
import TaskCard from "@/components/teacher/tasks/TaskCard.vue";
import TaskRecordingModal from "@/components/teacher/tasks/TaskRecordingModal.vue";
import SearchIcon from "@/assets/icons/search.svg?component";

const store = useTeacherTasksStore();

const isFiltered = computed(() => {
  return store.filters.search ||
    store.filters.status !== 'all' ||
    store.filters.type !== 'all' ||
    store.filters.class_id;
});

function viewTask(task) {
  // باز کردن جزئیات تسک
  console.log('View task:', task);
}

onMounted(async () => {
  await Promise.all([
    store.fetchTasks(),
    store.fetchStatistics(),
    store.fetchClasses()
  ]);
});
</script>