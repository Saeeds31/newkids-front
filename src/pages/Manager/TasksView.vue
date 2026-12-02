<!-- src/pages/Manager/TasksView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header with filters -->
    <div
      class="flex items-center justify-between flex-wrap gap-3 bg-white rounded-2xl border border-gray-100 shadow-sm px-[clamp(10px,2vw,18px)] py-[clamp(10px,1.8vh,16px)]"
    >
      <div class="flex items-center gap-2 flex-wrap order-1 py-1">
        <span class="text-[clamp(20px,2.2vw,28px)] font-extrabold text-gray-900 leading-none">
          مدیریت وظایف
        </span>

        <!-- جستجو -->
        <div class="relative">
          <input
            v-model="store.filters.search"
            type="text"
            class="h-[clamp(40px,5vh,46px)] min-w-[clamp(150px,20vw,250px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40 placeholder:text-gray-400"
            placeholder="جستجوی وظیفه..."
            @keyup.enter="store.applyFilters()"
          />
          <SearchIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <!-- فیلتر وضعیت -->
        <div class="relative">
          <select
            v-model="store.filters.status"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(100px,12vw,140px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40"
          >
            <option value="all">همه وضعیت‌ها</option>
            <option v-for="status in store.statusOptions" :key="status.value" :value="status.value">
              {{ status.label }}
            </option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <!-- فیلتر نوع -->
        <div class="relative">
          <select
            v-model="store.filters.type"
            class="appearance-none h-[clamp(40px,5vh,46px)] min-w-[clamp(100px,12vw,140px)] rounded-full border border-gray-300 bg-white pr-5 pl-10 text-[clamp(13px,1.4vw,18px)] font-medium text-gray-900 leading-none focus:outline-none focus:ring-2 focus:ring-brand-400/40"
          >
            <option value="all">همه انواع</option>
            <option v-for="type in store.typeOptions" :key="type.value" :value="type.value">
              {{ type.icon }} {{ type.label }}
            </option>
          </select>
          <ChevronDownIcon class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        <button
          type="button"
          @click="store.applyFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-800 text-sm md:text-base font-bold transition-colors inline-flex items-center gap-2"
        >
          اعمال فیلتر
          <FilterIcon class="shrink-0" />
        </button>

        <button
          v-if="isFiltered"
          type="button"
          @click="store.resetFilters()"
          class="h-[clamp(40px,5vh,46px)] px-[clamp(10px,1.5vw,18px)] rounded-full border border-gray-300 hover:bg-gray-50 text-gray-600 text-sm font-medium transition-colors inline-flex items-center gap-1"
        >
          <XIcon class="w-4 h-4" />
          پاک کردن
        </button>
      </div>

      <button
        @click="onOpenCreate"
        class="order-2 h-[clamp(40px,5vh,46px)] px-[clamp(12px,1.8vw,22px)] rounded-full bg-brand-300 hover:bg-brand-400 text-gray-900 font-bold inline-flex justify-center items-center gap-2 transition-colors"
      >
        <AddIcon class="shrink-0" />
        افزودن وظیفه جدید
      </button>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      <StatCard
        v-for="stat in statCards"
        :key="stat.key"
        :label="stat.label"
        :value="stat.value"
        :icon="stat.icon"
        :color="stat.color"
        :loading="store.loading"
      />
    </div>

    <!-- Tasks Grid -->
    <div class="bg-white rounded-2xl border border-[#E6EAF0] shadow-sm overflow-hidden">
      <div class="flex items-center justify-between px-[clamp(14px,2vw,30px)] pt-[clamp(16px,2.5vh,28px)]">
        <h3 class="text-sm md:text-base leading-none font-extrabold text-[#111827]">
          لیست وظایف
        </h3>
        <div class="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#111827]">
          <span>تعداد وظایف :</span>
          <span class="font-extrabold">{{ store.filteredTasks.length }}</span>
        </div>
      </div>

      <div class="p-[clamp(12px,2vw,20px)]">
        <div v-if="store.loading" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          در حال دریافت اطلاعات...
        </div>
        <div v-else-if="store.error" class="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 text-sm">
          {{ store.error }}
        </div>
        <div v-else-if="store.filteredTasks.length === 0" class="rounded-2xl border border-gray-100 p-8 text-center text-gray-500">
          هیچ وظیفه‌ای ثبت نشده است.
        </div>
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[clamp(10px,1.5vw,22px)]">
          <TaskCard
            v-for="task in store.filteredTasks"
            :key="task.id"
            :task="task"
            @edit="store.openEditModal"
            @delete="store.deleteTask"
            @view="viewTask"
          />
        </div>
      </div>
    </div>

    <TaskFormModal
      v-model="store.isModalOpen"
      :mode="store.modalMode"
      :initial-data="store.editingTask"
      :submitting="store.submitting"
      @submit="onSubmitModal"
    />

    <!-- Task Detail Modal -->
    <TaskDetailModal
      v-if="selectedTask"
      v-model="isDetailModalOpen"
      :task="selectedTask"
      @close="selectedTask = null"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useManagerTasksStore } from "@/stores/manager/tasks";
import TaskFormModal from "@/components/manager/tasks/TaskFormModal.vue";
import TaskCard from "@/components/manager/tasks/TaskCard.vue";
import TaskDetailModal from "@/components/manager/tasks/TaskDetailModal.vue";
import StatCard from "@/components/manager/tasks/StatCard.vue";
import { toast } from "vue3-toastify";

// Icons
import FilterIcon from "@/assets/icons/filter.svg?component";
import AddIcon from "@/assets/icons/add.svg?component";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg?component";
import SearchIcon from "@/assets/icons/search.svg?component";
import XIcon from "@/assets/icons/x-circle.svg?component";

const store = useManagerTasksStore();
const isDetailModalOpen = ref(false);
const selectedTask = ref(null);

const isFiltered = computed(() => {
  return store.filters.search ||
    store.filters.status !== 'all' ||
    store.filters.type !== 'all' ||
    store.filters.class_id ||
    store.filters.teacher_id;
});

const statCards = computed(() => [
  { key: 'total', label: 'کل وظایف', value: store.summary.total, icon: '📋', color: 'blue' },
  { key: 'todo', label: 'انجام نشده', value: store.summary.todo, icon: '⏳', color: 'gray' },
  { key: 'doing', label: 'در حال انجام', value: store.summary.doing, icon: '🔄', color: 'yellow' },
  { key: 'done', label: 'انجام شده', value: store.summary.done, icon: '✅', color: 'green' },
  { key: 'routine', label: 'روتین', value: store.summary.routine, icon: '🔄', color: 'purple' },
  { key: 'once', label: 'یکبار', value: store.summary.once, icon: '📌', color: 'orange' }
]);

onMounted(async () => {
  await store.fetchFormData();
  await store.fetchTasks();
  await store.fetchSummary();
});

function onOpenCreate() {
  store.openCreateModal();
}

async function onSubmitModal(payload) {
  try {
    if (store.modalMode === "create") {
      await store.addTask(payload);
    } else {
      await store.updateTask(payload.id, payload);
    }
  } catch (err) {
    // Error already handled in store
  }
}

function viewTask(task) {
  selectedTask.value = task;
  isDetailModalOpen.value = true;
}
</script>