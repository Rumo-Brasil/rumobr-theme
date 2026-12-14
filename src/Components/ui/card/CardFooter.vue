<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <div
        data-slot="card-footer"
        :class="
            cn('flex items-center px-[22px] [.border-t]:pt-[22px]', props.class)
        "
    >
        <slot />
    </div>
</template>
