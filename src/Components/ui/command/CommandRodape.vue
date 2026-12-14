<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{ class?: HTMLAttributes['class'] }>();
</script>

<template>
    <div
        data-slot="command-footer"
        :class="
            cn(
                'flex gap-3.5 border-t border-linha px-3.5 py-[9px] text-[11.5px] text-texto-suave',
                props.class,
            )
        "
    >
        <slot />
    </div>
</template>
