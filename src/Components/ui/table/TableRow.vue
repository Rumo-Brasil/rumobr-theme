<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
}>();
</script>

<template>
    <tr
        data-slot="table-row"
        :class="
            cn(
                'border-b border-linha transition-colors last:border-0 hover:bg-muted/60',
                props.class,
            )
        "
    >
        <slot />
    </tr>
</template>
