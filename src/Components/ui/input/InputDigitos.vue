<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';
import { somenteDigitos } from '@/Utils/Numero';
import { classesInput } from './estilos';

/**
 * Campo que só aceita dígitos, ao digitar e ao colar.
 *
 * Colar `35.2410-1234/5678 9012` deixa apenas `3524101234567890 12` sem os
 * separadores. O `Input.vue` não serve aqui: ele usa `v-model`, e um valor
 * recusado continuaria na tela até a próxima re-renderização.
 */
// O atributo solto (`required`, `title`, ...) tem de cair no <input>, e não
// no invólucro que abriga o prefixo, o sufixo ou o calendário.
defineOptions({ inheritAttrs: false });

const props = defineProps<{
    modelValue?: string | null;
    maxlength?: number;
    id?: string;
    name?: string;
    placeholder?: string;
    disabled?: boolean;
    readonly?: boolean;
    ariaInvalid?: boolean;
    class?: HTMLAttributes['class'];
}>();

const emit = defineEmits<{
    'update:modelValue': [valor: string];
}>();

const limpar = (valor: string): string => {
    const digitos = somenteDigitos(valor);

    return props.maxlength ? digitos.slice(0, props.maxlength) : digitos;
};

const aplicar = (alvo: HTMLInputElement, valor: string) => {
    const limpo = limpar(valor);

    alvo.value = limpo;
    emit('update:modelValue', limpo);
};

const aoDigitar = (evento: Event) => {
    const alvo = evento.target as HTMLInputElement;

    aplicar(alvo, alvo.value);
};

const aoColar = (evento: ClipboardEvent) => {
    const colado = evento.clipboardData?.getData('text') ?? '';

    if (colado === '') return;

    evento.preventDefault();

    aplicar(evento.target as HTMLInputElement, colado);
};
</script>

<template>
    <input
        v-bind="$attrs"
        :id="props.id"
        :name="props.name"
        :value="props.modelValue ?? ''"
        type="text"
        inputmode="numeric"
        autocomplete="off"
        :maxlength="props.maxlength"
        :placeholder="props.placeholder"
        :disabled="props.disabled"
        :readonly="props.readonly"
        :aria-invalid="props.ariaInvalid"
        data-slot="input"
        :class="cn(classesInput, props.class)"
        @input="aoDigitar"
        @paste="aoColar"
    />
</template>
