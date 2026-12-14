<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { Search } from 'lucide-vue-next';
import { ListboxFilter } from 'reka-ui';
import { inject } from 'vue';
import { cn } from '@/lib/utils';
import { chaveContextoCommand } from './contexto';

const props = defineProps<{
    class?: HTMLAttributes['class'];
    placeholder?: string;
}>();
const contexto = inject(chaveContextoCommand);
</script>

<template>
    <div
        data-slot="command-input-wrapper"
        class="flex items-center gap-2.5 border-b border-linha px-4 py-3.5"
    >
        <Search class="size-[18px] shrink-0 text-texto-suave" />
        <ListboxFilter
            v-model="contexto!.busca.value"
            data-slot="command-input"
            auto-focus
            :placeholder="props.placeholder"
            :class="
                cn(
                    'min-w-0 flex-1 border-0 bg-transparent text-[15.5px] outline-none placeholder:text-texto-suave',
                    props.class,
                )
            "
        />
    </div>
</template>
