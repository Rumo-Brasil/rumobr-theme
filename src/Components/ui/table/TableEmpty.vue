<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';

// Linha exibida quando a tabela não tem registros. Telas com filtro de
// período usam o texto padrão; cadastros passam "Nenhum registro encontrado".
const props = withDefaults(
    defineProps<{
        colspan: number;
        class?: HTMLAttributes['class'];
    }>(),
    {},
);
</script>

<template>
    <tr data-slot="table-empty">
        <td
            :colspan="props.colspan"
            :class="
                cn('px-3 py-12 text-center text-muted-foreground', props.class)
            "
        >
            <slot>Sem dados para o período selecionado</slot>
        </td>
    </tr>
</template>
