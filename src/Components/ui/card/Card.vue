<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <div
        data-slot="card"
        :class="
            cn(
                'flex flex-col gap-4 rounded-card bg-card py-[22px] text-card-foreground shadow-card',
                props.class,
            )
        "
    >
        <slot />
    </div>
</template>
