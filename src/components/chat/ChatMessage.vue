<template>
    <div class="flex" :class="isMe ? 'justify-end' : 'justify-start'">
        <!-- Intro Message -->
        <div v-if="isIntro" class="w-full mb-4">
            <div class="bg-gray-100 rounded-xl p-3 text-center max-w-2xl mx-auto">
                <pre class="text-xs text-gray-600 whitespace-pre-wrap text-right">{{ message.message }}</pre>
            </div>
        </div>

        <!-- Regular Message -->
        <div v-else class="max-w-[70%]">
            <div class="rounded-xl p-3" :class="isMe ? 'bg-brand-300 text-gray-900' : 'bg-gray-100 text-gray-800'">
                <p class="text-sm whitespace-pre-wrap break-words">{{ message.message }}</p>
            </div>
            <div class="flex items-center gap-2 mt-0.5 text-[10px] text-gray-400">
                <span>{{ message.time_ago || '' }}</span>
                <span v-if="isMe && message.is_read" class="text-green-500">✓✓</span>
                <span v-else-if="isMe" class="text-gray-300">✓</span>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    message: { type: Object, required: true },
    isMe: { type: Boolean, default: false },
    isIntro: { type: Boolean, default: false }
});
</script>