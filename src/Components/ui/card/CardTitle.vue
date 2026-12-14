<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <h3
        data-slot="card-title"
        :class="
            cn(
                'text-[15.5px] leading-[1.3] font-semibold tracking-[-0.012em]',
                props.class,
            )
        "
    >
        <slot />
    </h3>
</template>
