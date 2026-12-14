<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import InputDecimal from './InputDecimal.vue';

/**
 * Campo de valor em reais — o `InputDecimal` com o prefixo `R$`.
 *
 * CONTRATO: a tela mostra `1.234,56`; o `v-model` devolve o número em ponto
 * decimal, como string (`"1234.56"`), que é o que as regras `numeric` dos
 * FormRequests esperam. Campo vazio devolve `""`. `casas` (padrão 2) serve
 * a preço unitário pequeno, como R$ 0,1150/kg; com `casasMinimas` o campo
 * mostra `0,00` e aceita as casas extras só se forem digitadas.
 */
defineOptions({ inheritAttrs: false });

withDefaults(
    defineProps<{
        modelValue?: string | number | null;
        casas?: number;
        /** Digitação livre: mostra `0,00` e aceita até `casas` decimais. */
        casasMinimas?: number;
        id?: string;
        name?: string;
        placeholder?: string;
        disabled?: boolean;
        readonly?: boolean;
        ariaInvalid?: boolean;
        class?: HTMLAttributes['class'];
    }>(),
    { casas: 2 },
);

const emit = defineEmits<{
    'update:modelValue': [valor: string];
}>();
</script>

<template>
    <InputDecimal
        v-bind="{ ...$attrs, ...$props }"
        prefixo="R$"
        @update:model-value="emit('update:modelValue', $event)"
    />
</template>
