<script setup lang="ts">
import type { TabsListProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { TabsList } from 'reka-ui';
import { nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import { cn } from '@/lib/utils';

const props = defineProps<
    TabsListProps & { class?: HTMLAttributes['class'] }
>();
const delegatedProps = reactiveOmit(props, 'class');

// Indicador que desliza até a aba ativa (posição e largura). A transição só
// liga depois da primeira medição, para não "voar" da esquerda ao montar.
const lista = useTemplateRef<{ $el: HTMLElement }>('lista');
const indicador = ref({ left: 0, top: 0, width: 0, height: 0, visivel: false });
const animar = ref(false);

let observadorMutacao: MutationObserver | null = null;
let observadorTamanho: ResizeObserver | null = null;

function posicionar() {
    const el = lista.value?.$el;
    const ativa = el?.querySelector<HTMLElement>(
        '[data-slot="tabs-trigger"][data-state="active"]',
    );
    if (!ativa) {
        indicador.value = {
            left: 0,
            top: 0,
            width: 0,
            height: 0,
            visivel: false,
        };
        return;
    }
    // Mede também topo e altura: com flex-wrap a aba ativa pode estar na
    // segunda linha, e padding próprio da lista desloca as abas.
    indicador.value = {
        left: ativa.offsetLeft,
        top: ativa.offsetTop,
        width: ativa.offsetWidth,
        height: ativa.offsetHeight,
        visivel: true,
    };
    // Aba que muda de largura sem a lista mudar (contador, fonte carregando).
    el?.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]').forEach(
        (aba) => observadorTamanho?.observe(aba),
    );
}

onMounted(async () => {
    const el = lista.value?.$el;
    if (!el) return;
    observadorTamanho = new ResizeObserver(posicionar);
    observadorTamanho.observe(el);
    posicionar();
    observadorMutacao = new MutationObserver(posicionar);
    observadorMutacao.observe(el, {
        attributes: true,
        attributeFilter: ['data-state'],
        subtree: true,
        childList: true,
    });
    await nextTick();
    requestAnimationFrame(() => {
        animar.value = true;
    });
});

onBeforeUnmount(() => {
    observadorMutacao?.disconnect();
    observadorTamanho?.disconnect();
});
</script>

<template>
    <TabsList
        ref="lista"
        data-slot="tabs-list"
        v-bind="delegatedProps"
        :class="
            cn(
                'relative flex w-fit max-w-full [scrollbar-width:none] gap-1 self-start overflow-x-auto rounded-[14px] bg-card p-1 shadow-card',
                props.class,
            )
        "
    >
        <span
            aria-hidden="true"
            data-slot="tabs-indicator"
            class="pointer-events-none absolute top-0 left-0 z-0 rounded-[10px] bg-destaque"
            :class="
                animar
                    ? 'transition-[transform,width,height] duration-[350ms] ease-[cubic-bezier(.3,.9,.3,1)] motion-reduce:transition-none'
                    : ''
            "
            :style="{
                width: `${indicador.width}px`,
                height: `${indicador.height}px`,
                transform: `translate(${indicador.left}px, ${indicador.top}px)`,
                opacity: indicador.visivel ? 1 : 0,
            }"
        />
        <slot />
    </TabsList>
</template>
