<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { ListboxGroup, ListboxGroupLabel } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
    heading?: string;
}>();
</script>

<template>
    <!-- Grupo sem nenhum item visível some junto. -->
    <ListboxGroup
        data-slot="command-group"
        :class="cn('[&:not(:has([role=option]))]:hidden', props.class)"
    >
        <ListboxGroupLabel
            v-if="heading"
            class="px-2.5 pt-2.5 pb-1 text-[11px] font-semibold tracking-[0.07em] text-texto-suave uppercase"
        >
            {{ heading }}
        </ListboxGroupLabel>
        <slot />
    </ListboxGroup>
</template>
