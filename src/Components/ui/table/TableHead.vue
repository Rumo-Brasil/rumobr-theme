<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<{
    class?: HTMLAttributes['class'];
    /** Fixa a coluna à direita ao rolar a grade na horizontal (coluna de ações). */
    fixa?: boolean;
}>();
</script>

<template>
    <th
        data-slot="table-head"
        :data-coluna-fixa="props.fixa || undefined"
        :class="
            cn(
                'h-11 px-3 py-3 text-left align-middle text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap text-texto-suave uppercase first:pl-(--tabela-borda-lateral) last:pr-(--tabela-borda-lateral)',
                props.class,
            )
        "
    >
        <slot />
    </th>
</template>
