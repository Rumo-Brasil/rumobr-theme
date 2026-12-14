<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { reactiveOmit } from '@vueuse/core';
import { X } from 'lucide-vue-next';
import {
    DialogClose,
    DialogContent,
    DialogPortal,
    useForwardPropsEmits,
} from 'reka-ui';
import { cn } from '@/lib/utils';
import SheetOverlay from './SheetOverlay.vue';

interface SheetContentProps extends DialogContentProps {
    class?: HTMLAttributes['class'];
    /** `flutuante`: gaveta lateral solta da borda, com raio grande (padrão do protótipo). */
    side?: 'top' | 'right' | 'bottom' | 'left' | 'flutuante';
    /** Omite o botão de fechar embutido (o cabeçalho da gaveta traz o seu). */
    semFechar?: boolean;
}

defineOptions({
    inheritAttrs: false,
});

const props = withDefaults(defineProps<SheetContentProps>(), {
    side: 'right',
});
const emits = defineEmits<DialogContentEmits>();

const delegatedProps = reactiveOmit(props, 'class', 'side', 'semFechar');

const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
    <DialogPortal>
        <SheetOverlay
            v-if="side === 'flutuante'"
            class="bg-black/40 backdrop-blur-[3px] motion-reduce:animate-none"
        />
        <SheetOverlay v-else />
        <DialogContent
            data-slot="sheet-content"
            :class="
                cn(
                    'fixed z-50 flex flex-col gap-4 bg-popover text-popover-foreground shadow-elevada transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500',
                    side === 'right' &&
                        'inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm',
                    side === 'left' &&
                        'inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm',
                    side === 'top' &&
                        'inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
                    side === 'flutuante' &&
                        'inset-y-2 right-2 h-auto w-[min(520px,calc(100%-16px))] gap-0 overflow-hidden rounded-[22px] border-0 bg-card shadow-elevada data-[state=closed]:slide-out-to-right-10 data-[state=open]:slide-in-from-right-10 motion-reduce:animate-none motion-reduce:transition-none',
                    side === 'bottom' &&
                        'inset-x-0 bottom-0 h-auto border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
                    props.class,
                )
            "
            v-bind="{ ...$attrs, ...forwarded }"
        >
            <slot />

            <DialogClose
                v-if="!semFechar"
                class="absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary"
            >
                <X class="size-4" />
                <span class="sr-only">Close</span>
            </DialogClose>
        </DialogContent>
    </DialogPortal>
</template>
