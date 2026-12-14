<script setup lang="ts">
import { computed } from 'vue';
import type { HTMLAttributes } from 'vue';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

type Props = {
    open?: boolean;
    title?: string;
    /**
     * Texto logo abaixo do título, dentro do cabeçalho (gap de 8px). Diferente
     * de `description`, que vai no bloco de conteúdo, separado do título.
     */
    subtitle?: string;
    description?: string;
    showCloseButton?: boolean;
    dismissible?: boolean;
    /** Classes extras no conteúdo do diálogo (ex.: largura máxima maior). */
    contentClass?: HTMLAttributes['class'];
    /** Classe do corpo. Ex.: `min-h-0 flex-1 overflow-y-auto` para só o corpo
     *  rolar, com título e rodapé fixos (junto de `flex max-h-[90vh] flex-col`
     *  em `contentClass`). */
    bodyClass?: HTMLAttributes['class'];
    /** Alinhamento dos botões do rodapé. */
    alinhamentoRodape?: 'centro' | 'direita';
    /**
     * `confirmacao`: faixa da marca no topo, ícone acima do título, cabeçalho
     * centralizado e rodapé em faixa cinza — para confirmar uma ação.
     */
    variante?: 'padrao' | 'confirmacao';
};

const props = withDefaults(defineProps<Props>(), {
    open: false,
    showCloseButton: true,
    dismissible: true,
    alinhamentoRodape: 'direita',
    variante: 'padrao',
});

const confirmacao = computed(() => props.variante === 'confirmacao');

const emits = defineEmits<{
    'update:open': [value: boolean];
}>();

const isOpen = computed({
    get: () => props.open,
    set: (value: boolean) => emits('update:open', value),
});
</script>

<template>
    <Dialog v-model:open="isOpen">
        <DialogContent
            :show-close-button="showCloseButton"
            :class="
                cn(
                    'text-center',
                    confirmacao &&
                        'overflow-hidden border-t-4 border-t-marca pb-0',
                    contentClass,
                )
            "
            @interact-outside="
                (e) => {
                    if (!dismissible) e.preventDefault();
                }
            "
            @pointer-down-outside="
                (e) => {
                    if (!dismissible) e.preventDefault();
                }
            "
        >
            <div
                v-if="confirmacao && $slots.icon"
                class="flex justify-center pt-2"
            >
                <slot name="icon" />
            </div>
            <DialogHeader
                v-if="title || $slots.title"
                :class="
                    confirmacao ? 'text-center sm:text-center' : 'text-left'
                "
            >
                <DialogTitle v-if="title || $slots.title">
                    <slot name="title">{{ title }}</slot>
                </DialogTitle>
                <DialogDescription
                    v-if="subtitle"
                    :class="confirmacao ? 'text-center' : 'text-left'"
                >
                    {{ subtitle }}
                </DialogDescription>
            </DialogHeader>
            <div
                v-if="!confirmacao && $slots.icon"
                class="flex justify-center py-2"
            >
                <slot name="icon" />
            </div>
            <div
                v-if="description || $slots.description || $slots.default"
                :class="cn('min-w-0 py-2', bodyClass)"
            >
                <DialogDescription
                    v-if="description || $slots.description"
                    class="text-center"
                >
                    <slot name="description">{{ description }}</slot>
                </DialogDescription>
                <div v-if="$slots.default" class="min-w-0 text-center">
                    <slot />
                </div>
            </div>
            <DialogFooter
                v-if="$slots.footer"
                :class="[
                    alinhamentoRodape === 'direita'
                        ? 'sm:justify-end'
                        : 'sm:justify-center',
                    confirmacao &&
                        '-mx-6 gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4',
                ]"
            >
                <slot name="footer" />
            </DialogFooter>
        </DialogContent>
    </Dialog>
</template>
