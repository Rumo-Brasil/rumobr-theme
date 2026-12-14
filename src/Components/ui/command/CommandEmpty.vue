<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { inject } from 'vue';
import { cn } from '@/lib/utils';
import { chaveContextoCommand } from './contexto';

const props = defineProps<{ class?: HTMLAttributes['class'] }>();
const contexto = inject(chaveContextoCommand);
</script>

<template>
    <div
        v-if="contexto && contexto.visiveis.value.size === 0"
        data-slot="command-empty"
        :class="
            cn(
                'py-8 text-center text-[13px] text-muted-foreground',
                props.class,
            )
        "
    >
        <slot>Nenhum resultado</slot>
    </div>
</template>
