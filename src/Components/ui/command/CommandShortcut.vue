<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{ class?: HTMLAttributes['class'] }>();
</script>

<template>
    <small
        data-slot="command-shortcut"
        :class="cn('ml-auto text-xs text-texto-suave', props.class)"
    >
        <slot />
    </small>
</template>
