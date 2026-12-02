<template>
  <div
    @click="$emit('click')"
    class="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer group"
  >
    <div class="relative h-32 bg-gradient-to-r from-brand-100 to-brand-200">
      <img
        v-if="classItem.image"
        :src="classItem.image"
        class="w-full h-full object-cover"
        @error="onImageError"
      />
      <div v-else class="w-full h-full flex items-center justify-center text-5xl">
        🏫
      </div>
      <div class="absolute top-2 right-2">
        <span class="text-xs px-2 py-0.5 rounded-full bg-white/80 text-gray-700 font-medium">
          {{ classItem.grade_name }}
        </span>
      </div>
    </div>

    <div class="p-4">
      <h4 class="font-bold text-gray-900 text-sm truncate">
        {{ classItem.full_name || classItem.name }}
      </h4>

      <div class="flex items-center gap-3 mt-2 text-xs text-gray-500">
        <span class="flex items-center gap-1">
          👨‍🎓 {{ classItem.students_count || 0 }}
        </span>
        <span class="flex items-center gap-1">
          📚 {{ classItem.subjects?.length || 0 }}
        </span>
        <span class="text-gray-300">|</span>
        <span>{{ classItem.academic_year }}</span>
      </div>

      <div class="mt-3 flex flex-wrap gap-1">
        <span
          v-for="subject in classItem.subjects?.slice(0, 3)"
          :key="subject.id"
          class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600"
        >
          {{ subject.subject_name }}
        </span>
        <span
          v-if="classItem.subjects?.length > 3"
          class="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400"
        >
          +{{ classItem.subjects.length - 3 }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  classItem: { type: Object, required: true }
});

defineEmits(['click']);

function onImageError(e) {
  e.target.src = '';
  e.target.style.display = 'none';
}
</script>