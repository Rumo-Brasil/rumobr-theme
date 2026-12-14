<script setup lang="ts">
import type { DialogRootEmits, DialogRootProps } from 'reka-ui';
import {
    DialogContent,
    DialogDescription,
    DialogPortal,
    DialogRoot,
    DialogTitle,
    useForwardPropsEmits,
} from 'reka-ui';
import { DialogOverlay } from '@/components/ui/dialog';
import Command from './Command.vue';

// Paleta flutuante (Ctrl K). A ligação com o menu e o atalho é de quem usa.
const props = withDefaults(
    defineProps<DialogRootProps & { titulo?: string; descricao?: string }>(),
    {
        titulo: 'Busca rápida',
        descricao: 'Digite para buscar e use as setas para navegar.',
    },
);
const emits = defineEmits<DialogRootEmits>();
const forwarded = useForwardPropsEmits(props, emits);
</script>

<template>
    <DialogRoot v-bind="forwarded">
        <DialogPortal>
            <DialogOverlay />
            <DialogContent
                data-slot="command-dialog"
                class="fixed top-[14vh] left-1/2 z-50 w-[min(620px,calc(100%-24px))] -translate-x-1/2 overflow-hidden rounded-[18px] bg-card shadow-elevada ring-1 ring-border outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"
            >
                <DialogTitle class="sr-only">{{ titulo }}</DialogTitle>
                <DialogDescription class="sr-only">{{
                    descricao
                }}</DialogDescription>
                <Command>
                    <slot />
                </Command>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>
