<script setup lang="ts">
import type { TabsTriggerProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { TabsTrigger } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = defineProps<
    TabsTriggerProps & { class?: HTMLAttributes['class'] }
>();
const delegatedProps = reactiveOmit(props, 'class');
</script>

<template>
    <TabsTrigger
        data-slot="tabs-trigger"
        v-bind="delegatedProps"
        :class="
            cn(
                'relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-[10px] px-4 py-[9px] text-[13.5px] font-medium whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-destaque-texto data-[state=active]:hover:text-destaque-texto',
                props.class,
            )
        "
    >
        <slot />
    </TabsTrigger>
</template>
