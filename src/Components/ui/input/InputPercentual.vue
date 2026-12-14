<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';
import {
    formatarDigitos,
    normalizarDigitos,
    somenteDigitos,
    textoParaDigitos,
    valorParaDigitos,
} from '@/Utils/Numero';
import { classesInput } from './estilos';

/**
 * Campo de percentual. A tela sempre mostra o percentual: `12,34 %`.
 *
 * CONTRATO — leia antes de usar, porque o backend guarda os dois formatos:
 *
 * - `base="cem"` (padrão): o `v-model` devolve `"12.34"`. É o formato de
 *   `percentual_saidas_tributadas` e de `residual_percentual` na simulação,
 *   validados com `max:100`.
 * - `base="fracao"`: o `v-model` devolve `"0.1234"`. É o formato de
 *   `taxa_juros_mensal` e de `residual_percentual` na política de depreciação,
 *   validados com `max:1`.
 *
 * Escolher a base errada erra o valor em 100 vezes. Confira a regra do
 * FormRequest do campo antes de decidir.
 *
 * A digitação é da direita para a esquerda, sobre o percentual: teclar `118`
 * mostra `1,18 %` e devolve `0.0118` em fração ou `1.18` em base cem.
 */
const CASAS = 2;

// O atributo solto (`required`, `title`, ...) tem de cair no <input>, e não
// no invólucro que abriga o prefixo, o sufixo ou o calendário.
defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue?: string | number | null;
        base?: 'fracao' | 'cem';
        /** Teto em percentual. Acima dele a digitação é recusada. */
        max?: number;
        id?: string;
        name?: string;
        placeholder?: string;
        disabled?: boolean;
        readonly?: boolean;
        ariaInvalid?: boolean;
        class?: HTMLAttributes['class'];
    }>(),
    { base: 'cem', max: 100 },
);

const emit = defineEmits<{
    'update:modelValue': [valor: string];
}>();

/** Multiplicador que leva o valor guardado para a escala de percentual. */
const escala = computed(() => (props.base === 'fracao' ? 100 : 1));

/** Casas decimais do valor devolvido: a fração tem duas a mais. */
const casasNoPayload = computed(() =>
    props.base === 'fracao' ? CASAS + 2 : CASAS,
);

const digitos = ref(valorParaDigitos(props.modelValue, CASAS, escala.value));

const exibicao = computed(() =>
    digitos.value === '' ? '' : formatarDigitos(digitos.value, CASAS),
);

watch(
    () => props.modelValue,
    (novo) => {
        const deFora = valorParaDigitos(novo, CASAS, escala.value);

        if (deFora !== digitos.value) digitos.value = deFora;
    },
);

const percentualDe = (valor: string): number =>
    Number(valor || '0') / 10 ** CASAS;

const emitir = () => {
    if (digitos.value === '') {
        emit('update:modelValue', '');

        return;
    }

    const percentual = percentualDe(digitos.value);
    const bruto = props.base === 'fracao' ? percentual / 100 : percentual;

    emit('update:modelValue', bruto.toFixed(casasNoPayload.value));
};

/** Recusa o que passar do teto, em vez de truncar num valor que ninguém pediu. */
const dentroDoTeto = (candidato: string): boolean =>
    candidato === '' || percentualDe(candidato) <= props.max;

/**
 * O valor do DOM é reescrito na mão porque o campo não usa `v-model`: quando a
 * digitação não muda a exibição (uma letra, ou um dígito recusado pelo teto),
 * o Vue não tem o que re-renderizar e o caractere ficaria na tela.
 */
const sincronizar = (alvo: HTMLInputElement) => {
    alvo.value = exibicao.value;
};

const aoDigitar = (evento: Event) => {
    const alvo = evento.target as HTMLInputElement;
    const candidato = normalizarDigitos(
        somenteDigitos(alvo.value).slice(0, 12),
    );

    if (dentroDoTeto(candidato)) digitos.value = candidato;

    sincronizar(alvo);
    emitir();
};

const aoColar = (evento: ClipboardEvent) => {
    const texto = evento.clipboardData?.getData('text') ?? '';

    if (texto === '') return;

    evento.preventDefault();

    const candidato = textoParaDigitos(texto, CASAS);

    if (dentroDoTeto(candidato)) digitos.value = candidato;

    sincronizar(evento.target as HTMLInputElement);
    emitir();
};
</script>

<template>
    <div class="relative w-full">
        <input
            v-bind="$attrs"
            :id="props.id"
            :name="props.name"
            :value="exibicao"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            :placeholder="props.placeholder ?? '0,00'"
            :disabled="props.disabled"
            :readonly="props.readonly"
            :aria-invalid="props.ariaInvalid"
            data-slot="input"
            :class="cn(classesInput, 'pr-9', props.class)"
            @input="aoDigitar"
            @paste="aoColar"
        />
        <span
            class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground select-none"
        >
            %
        </span>
    </div>
</template>
