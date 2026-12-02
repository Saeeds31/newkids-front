<!-- src/pages/Parent/ReportsView.vue -->
<template>
  <div class="space-y-[clamp(14px,2.4vh,22px)]">
    <!-- Header -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      <div class="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 class="text-2xl font-extrabold text-gray-900">گزارش‌های ثبت شده</h1>
          <p class="text-sm text-gray-500 mt-1">مشاهده تمام گزارش‌های ثبت شده برای فرزندان</p>
        </div>
        <div class="text-sm text-gray-400">
          تعداد: {{ store.pagination.total }}
        </div>
      </div>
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
            placeholder="جستجو در گزارش‌ها..."
            @keyup.enter="store.applyFilters()"
          />
          <SearchIcon class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        <!-- فیلتر فرزند -->
        <select
          v-model="store.filters.child_id"
          @change="onChildChange"
          class="h-[40px] rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        >
          <option :value="null">همه فرزندان</option>
          <option v-for="child in store.children" :key="child.id" :value="child.id">
            {{ child.name }}
          </option>
        </select>

        <!-- فیلتر تسک -->
        <select
          v-model="store.filters.task_id"
          class="h-[40px] rounded-full border border-gray-300 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400/40"
        >
          <option :value="null">همه وظایف</option>
          <option v-for="task in store.tasks" :key="task.id" :value="task.id">
            {{ task.title }}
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

    <!-- Reports List -->
    <div class="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div class="p-5">
        <div v-if="store.loading" class="text-center py-12">
          <div class="inline-block w-8 h-8 border-3 border-brand-300 border-t-transparent rounded-full animate-spin" />
          <p class="text-gray-400 mt-2">در حال بارگذاری...</p>
        </div>

        <div v-else-if="store.reports.length === 0" class="text-center py-12">
          <span class="text-5xl">📭</span>
          <p class="text-gray-400 mt-3">هیچ گزارشی یافت نشد</p>
        </div>

        <div v-else class="space-y-4">
          <ReportCard
            v-for="report in store.filteredReports"
            :key="report.id"
            :report="report"
            @view="viewReport"
            @chat="goToChat"
          />
        </div>

        <!-- Pagination -->
        <div v-if="store.pagination.last_page > 1" class="mt-6 flex items-center justify-between">
          <div class="text-sm text-gray-500">
            نمایش {{ ((store.pagination.current_page - 1) * store.pagination.per_page) + 1 }} -
            {{ Math.min(store.pagination.current_page * store.pagination.per_page, store.pagination.total) }}
            از {{ store.pagination.total }}
          </div>
          <div class="flex items-center gap-1">
            <button
              @click="store.goToPage(store.pagination.current_page - 1)"
              :disabled="store.pagination.current_page === 1"
              class="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRightIcon class="w-4 h-4" />
            </button>
            <span class="px-3 py-1 text-sm font-medium text-gray-700">
              {{ store.pagination.current_page }} / {{ store.pagination.last_page }}
            </span>
            <button
              @click="store.goToPage(store.pagination.current_page + 1)"
              :disabled="store.pagination.current_page === store.pagination.last_page"
              class="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeftIcon class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Report Detail Modal -->
    <ReportDetailModal
      v-if="store.selectedReport"
      :open="isDetailModalOpen"
      :report="store.selectedReport"
      @close="closeDetailModal"
      @chat="goToChat"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useParentReportsStore } from "@/stores/parent/reports";
import ReportCard from "@/components/parent/reports/ReportCard.vue";
import ReportDetailModal from "@/components/parent/reports/ReportDetailModal.vue";
import SearchIcon from "@/assets/icons/search.svg?component";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg?component";
import ChevronLeftIcon from "@/assets/icons/chevron-left.svg?component";

const router = useRouter();
const store = useParentReportsStore();
const isDetailModalOpen = ref(false);

const isFiltered = computed(() => {
  return store.filters.search ||
    store.filters.child_id ||
    store.filters.task_id;
});

function onChildChange() {
  if (store.filters.child_id) {
    store.fetchTasksForChild(store.filters.child_id);
  } else {
    store.tasks = [];
  }
  store.filters.task_id = null;
}

async function viewReport(reportId) {
  await store.fetchReport(reportId);
  isDetailModalOpen.value = true;
}

function closeDetailModal() {
  isDetailModalOpen.value = false;
  store.selectedReport = null;
}

function goToChat(reportId, teacherId, studentId) {
  router.push({
    path: '/parent/chat',
    query: {
      report_id: reportId,
      teacher_id: teacherId,
      student_id: studentId
    }
  });
}

onMounted(async () => {
  await Promise.all([
    store.fetchReports(),
    store.fetchChildren()
  ]);
});

watch(() => store.filters.child_id, (newVal) => {
  if (!newVal) {
    store.tasks = [];
  }
});
</script>