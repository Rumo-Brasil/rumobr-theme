<script setup lang="ts">
import { computed } from 'vue';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';
import { somenteDigitos } from '@/Utils/Numero';
import { classesInput } from './estilos';

/**
 * Campo de competência em mm/aaaa.
 *
 * CONTRATO: a tela mostra `mm/aaaa`; o `v-model` devolve `AAAA-MM`, que é o
 * que as regras `date_format:Y-m` dos FormRequests esperam. Campo vazio ou
 * competência impossível devolvem `""`.
 *
 * NÃO É `<input type="month">`: o campo nativo é renderizado no idioma do
 * sistema operacional — num Windows em inglês aparece `November 2022` — e não
 * há configuração que force o formato. É o mesmo motivo do `InputData`.
 *
 * Sem calendário de propósito: escolher mês num seletor de dia induz o usuário
 * a informar um dia que a competência não tem.
 */
defineOptions({ inheritAttrs: false });

const props = defineProps<{
    modelValue?: string | null;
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

const ANO_MINIMO = 1900;
const ANO_MAXIMO = 2999;

/** `AAAA-MM` do modelo vira `mm/aaaa` para exibição. */
const exibicao = computed(() => {
    const valor = props.modelValue ?? '';

    if (/^\d{4}-\d{2}$/.test(valor)) {
        const [ano, mes] = valor.split('-');

        return `${mes}/${ano}`;
    }

    return valor;
});

const mascarar = (valor: string): string => {
    const digitos = somenteDigitos(valor).slice(0, 6);

    if (digitos.length <= 2) {
        return digitos;
    }

    return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
};

/** `mm/aaaa` completo e possível vira `AAAA-MM`; o resto vira string vazia. */
const paraModelo = (texto: string): string => {
    const digitos = somenteDigitos(texto);

    if (digitos.length !== 6) {
        return '';
    }

    const mes = Number(digitos.slice(0, 2));
    const ano = Number(digitos.slice(2));

    if (mes < 1 || mes > 12 || ano < ANO_MINIMO || ano > ANO_MAXIMO) {
        return '';
    }

    return `${digitos.slice(2)}-${digitos.slice(0, 2)}`;
};

const invalido = computed(() => {
    const texto = exibicao.value;

    return texto.length === 7 && paraModelo(texto) === '';
});

const aoDigitar = (evento: Event) => {
    const alvo = evento.target as HTMLInputElement;
    const mascarado = mascarar(alvo.value);

    // Reescreve o campo para o usuário não ver o caractere recusado piscar.
    alvo.value = mascarado;

    emit('update:modelValue', paraModelo(mascarado));
};

const aoColar = (evento: ClipboardEvent) => {
    const colado = evento.clipboardData?.getData('text') ?? '';

    if (colado === '') {
        return;
    }

    evento.preventDefault();

    // Aceita `11/2022`, `2022-11` e `112022` — o que importa são os dígitos, e
    // a ordem só é ambígua se o ano vier primeiro, caso que o `AAAA-MM`
    // resolve pelo tamanho.
    const digitos = somenteDigitos(colado);
    const texto = /^\d{4}-\d{2}$/.test(colado.trim())
        ? `${digitos.slice(4, 6)}/${digitos.slice(0, 4)}`
        : mascarar(digitos);

    const alvo = evento.target as HTMLInputElement;
    alvo.value = texto;

    emit('update:modelValue', paraModelo(texto));
};
</script>

<template>
    <div class="w-full">
        <input
            :id="props.id"
            v-bind="$attrs"
            :name="props.name"
            :value="exibicao"
            :placeholder="props.placeholder ?? 'mm/aaaa'"
            :disabled="props.disabled"
            :readonly="props.readonly"
            :aria-invalid="props.ariaInvalid || invalido || undefined"
            inputmode="numeric"
            autocomplete="off"
            maxlength="7"
            :class="cn(classesInput, props.class)"
            @input="aoDigitar"
            @paste="aoColar"
        />
        <p v-if="invalido" class="mt-1 text-xs text-destructive">
            Competência inválida.
        </p>
    </div>
</template>
