<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { ListboxItem, useId } from 'reka-ui';
import { computed, inject, onBeforeUnmount, watch } from 'vue';
import { cn } from '@/lib/utils';
import { chaveContextoCommand, normalizarBusca } from './contexto';

// `value` identifica o item; `palavras` acrescenta termos buscáveis (ex.: sinônimos).
const props = defineProps<{
    value: string;
    palavras?: string;
    disabled?: boolean;
    class?: HTMLAttributes['class'];
}>();
defineEmits<{ select: [event: CustomEvent] }>();

const contexto = inject(chaveContextoCommand);
const id = useId();

const visivel = computed(() => {
    const termo = normalizarBusca(contexto?.busca.value ?? '');
    if (!termo) return true;
    return normalizarBusca(`${props.value} ${props.palavras ?? ''}`).includes(
        termo,
    );
});

watch(
    visivel,
    (v) => {
        if (!contexto) return;
        const conjunto = new Set(contexto.visiveis.value);
        if (v) conjunto.add(id);
        else conjunto.delete(id);
        contexto.visiveis.value = conjunto;
    },
    { immediate: true },
);

onBeforeUnmount(() => {
    if (!contexto) return;
    const conjunto = new Set(contexto.visiveis.value);
    conjunto.delete(id);
    contexto.visiveis.value = conjunto;
});
</script>

<template>
    <ListboxItem
        v-if="visivel"
        data-slot="command-item"
        :value="value"
        :disabled="disabled"
        :class="
            cn(
                'flex w-full cursor-pointer items-center gap-2.5 rounded-[10px] px-2.5 py-[9px] text-left text-[13.5px] outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-marca-suave [&_svg]:text-texto-suave data-[highlighted]:[&_svg]:text-marca-texto [&_svg:not([class*=size-])]:size-4',
                props.class,
            )
        "
        @select="$emit('select', $event)"
    >
        <slot />
    </ListboxItem>
</template>
