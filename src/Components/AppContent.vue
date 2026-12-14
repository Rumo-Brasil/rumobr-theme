<script setup lang="ts">
import { computed } from 'vue';
import { SidebarInset } from '@/components/ui/sidebar';
import type { AppShellVariant } from '@/types';

type Props = {
    variant?: AppShellVariant;
    class?: string;
};

const props = withDefaults(defineProps<Props>(), {
    variant: 'sidebar',
});
const className = computed(() => props.class);
</script>

<template>
    <!-- min-w-0: sem ele, o conteúdo ao lado do menu não encolhe abaixo da
         largura mínima do que tem dentro (tabela larga, texto sem quebra) e a
         página inteira estoura a tela em notebook, em vez de a tabela rolar
         dentro do próprio quadro (overflow-x-auto). -->
    <SidebarInset
        v-if="props.variant === 'sidebar'"
        :class="['min-w-0', className]"
    >
        <slot />
    </SidebarInset>
    <main
        v-else
        class="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col gap-4 rounded-xl"
        :class="className"
    >
        <slot />
    </main>
</template>
