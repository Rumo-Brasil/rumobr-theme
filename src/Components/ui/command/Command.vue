<script setup lang="ts">
import type { ListboxRootEmits, ListboxRootProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { ListboxRoot, useForwardPropsEmits } from 'reka-ui';
import { nextTick, provide, ref, useTemplateRef, watch } from 'vue';
import { cn } from '@/lib/utils';
import { chaveContextoCommand } from './contexto';

// Paleta de comando: lista filtrável por texto, navegável pelo teclado.
const props = withDefaults(
    defineProps<ListboxRootProps & { class?: HTMLAttributes['class'] }>(),
    {
        modelValue: '',
    },
);
const emits = defineEmits<ListboxRootEmits>();

const delegatedProps = reactiveOmit(props, 'class');
const forwarded = useForwardPropsEmits(delegatedProps, emits);

const busca = ref('');
const visiveis = ref(new Set<string>());
provide(chaveContextoCommand, { busca, visiveis });

const lista = useTemplateRef<{ highlightFirstItem: () => void }>('lista');
watch(busca, async () => {
    await nextTick();
    lista.value?.highlightFirstItem();
});
</script>

<template>
    <ListboxRoot
        ref="lista"
        data-slot="command"
        v-bind="forwarded"
        :class="
            cn(
                'flex w-full flex-col overflow-hidden rounded-[18px] bg-card text-foreground',
                props.class,
            )
        "
    >
        <slot />
    </ListboxRoot>
</template>
