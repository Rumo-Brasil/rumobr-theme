<script setup lang="ts">
defineProps<{
    message?: string;
}>();
</script>

<template>
    <div v-show="message">
        <p class="text-sm text-erro-texto dark:text-erro">
            {{ message }}
        </p>
    </div>
</template>
