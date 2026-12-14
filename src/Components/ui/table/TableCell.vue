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
    <td
        data-slot="table-cell"
        :data-coluna-fixa="props.fixa || undefined"
        :class="
            cn(
                'px-3 py-[11px] align-middle whitespace-nowrap tabular-nums first:pl-(--tabela-borda-lateral) last:pr-(--tabela-borda-lateral)',
                props.class,
            )
        "
    >
        <slot />
    </td>
</template>
