<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { Primitive } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = withDefaults(
    defineProps<
        PrimitiveProps & {
            size?: 'sm' | 'md';
            isActive?: boolean;
            class?: HTMLAttributes['class'];
        }
    >(),
    {
        as: 'a',
        size: 'md',
    },
);
</script>

<template>
    <Primitive
        data-slot="sidebar-menu-sub-button"
        data-sidebar="menu-sub-button"
        :as="as"
        :as-child="asChild"
        :data-size="size"
        :data-active="isActive"
        :class="
            cn(
                'flex min-w-0 cursor-pointer items-center gap-[11px] overflow-hidden rounded-[11px] px-2.5 py-[7px] text-sidebar-foreground ring-sidebar-ring outline-hidden transition-[background-color,color] hover:bg-sidebar-accent hover:text-white focus-visible:ring-2 active:bg-sidebar-accent disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-[19px] [&>svg]:shrink-0 [&>svg]:text-grafite-suave hover:[&>svg]:text-white',
                'data-[active=true]:bg-marca data-[active=true]:text-white data-[active=true]:[&>svg]:text-white',
                size === 'sm' && 'text-xs',
                size === 'md' && 'text-[13.5px]',
                'group-data-[collapsible=icon]:hidden',
                props.class,
            )
        "
    >
        <slot />
    </Primitive>
</template>
