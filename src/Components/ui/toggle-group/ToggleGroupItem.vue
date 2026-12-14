<script setup lang="ts">
import type { ToggleGroupItemProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { ToggleGroupItem, useForwardProps } from 'reka-ui';
import { inject, ref } from 'vue';
import { cn } from '@/lib/utils';
import { VARIANTE_TOGGLE_GROUP } from './variante';

const props = defineProps<
    ToggleGroupItemProps & { class?: HTMLAttributes['class'] }
>();

const forwarded = useForwardProps(props);
const variant = inject(VARIANTE_TOGGLE_GROUP, ref('padrao' as const));
</script>

<template>
    <ToggleGroupItem
        data-slot="toggle-group-item"
        v-bind="forwarded"
        v-slot="slotProps"
        :class="
            cn(
                'relative z-10 inline-flex items-center justify-center font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                variant === 'pilula'
                    ? 'gap-1.5 rounded-lg px-[11px] py-[5px] text-[12.5px] whitespace-nowrap data-[state=off]:text-muted-foreground data-[state=on]:text-foreground'
                    : 'rounded-3xl px-4 py-2.5 text-sm data-[state=on]:text-primary-foreground',
                // O trilho e sempre `bg-marca-cinza-claro` (cinza claro da marca), inclusive no modo
                // escuro. `text-secondary` e #ebebeb: o rotulo nao selecionado ficava
                // invisivel sobre ele. `secondary-foreground` tambem nao serve, porque
                // inverte para quase branco no escuro e o trilho nao acompanha.
                variant === 'padrao' && 'data-[state=off]:text-marca-cinza',
                props.class,
            )
        "
    >
        <slot v-bind="slotProps" />
    </ToggleGroupItem>
</template>
