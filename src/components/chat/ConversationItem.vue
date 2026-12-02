<template>
    <div @click="$emit('click')"
        class="flex items-center gap-3 p-3 cursor-pointer transition-colors hover:bg-gray-50 border-r-4" :class="[
            active ? 'border-brand-400 bg-brand-50/30' : 'border-transparent',
            conversation.has_unread ? 'bg-amber-50/20' : ''
        ]">
        <!-- Avatar -->
        <div class="relative flex-shrink-0">
            <img :src="resolveImageUrl(conversation.student?.avatar)" class="w-12 h-12 rounded-full object-cover ring-2"
                :class="conversation.has_unread ? 'ring-brand-400' : 'ring-gray-200'" @error="handleImageError" />
            <span v-if="conversation.has_unread"
                class="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center">
                {{ conversation.unread_count > 9 ? '9+' : conversation.unread_count }}
            </span>
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between">
                <p class="text-sm font-bold text-gray-900 truncate">
                    {{ conversation.other_user?.name }}
                </p>
                <span class="text-[10px] text-gray-400 flex-shrink-0">
                    {{ conversation.last_message?.time_ago || '' }}
                </span>
            </div>
            <div class="flex items-center justify-between mt-0.5">
                <p class="text-xs text-gray-500 truncate flex-1">
                    {{ conversation.task_title }}
                </p>
                <span class="text-[10px] text-gray-400 mr-2 flex-shrink-0">
                    {{ conversation.student?.name || 'بدون نام' }}

                </span>
            </div>
            <p class="text-xs text-gray-600 truncate mt-0.5"
                :class="conversation.has_unread ? 'font-bold text-gray-800' : ''">
                {{ conversation.last_message?.is_from_me ? '📤 ' : '📥 ' }}
                {{ conversation.last_message?.message || 'بدون پیام' }}
            </p>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    conversation: { type: Object, required: true },
    active: { type: Boolean, default: false }
});

defineEmits(['click']);

const IMAGE_BASE = "https://api.newkids.ir/storage_public/";

function resolveImageUrl(path) {
    if (!path) return "/static_images/images/noimage.png";
    if (/^https?:\/\//i.test(path)) return path;
    const clean = String(path).replace(/^\/+/, "");
    return IMAGE_BASE + clean;
}

function handleImageError(event) {
    event.target.src = "/static_images/images/noimage.png";
}
</script>