<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';
import {
    completarDecimalLivre,
    decimalLivreParaValor,
    digitosParaDecimal,
    formatarDecimalLivre,
    lerDecimalLivre,
    valorParaDecimalLivre,
    formatarDigitos,
    normalizarDigitos,
    somenteDigitos,
    textoParaDigitos,
    valorParaDigitos,
} from '@/Utils/Numero';
import { classesInput } from './estilos';

/**
 * Campo decimal com máscara pt-BR, casas fixas e prefixo/sufixo opcionais
 * (`R$`, `ton`, `kg`, `m³`). É a base do `InputMoeda`; quantidades usam este
 * direto.
 *
 * CONTRATO: a tela mostra `1.234,56`; o `v-model` devolve o número em ponto
 * decimal, como string (`"1234.56"`), que é o que as regras `numeric` dos
 * FormRequests esperam. Campo vazio devolve `""`.
 *
 * A digitação é da direita para a esquerda: o primeiro dígito é a última
 * casa. Colar segue a regra de `textoParaDigitos` — com separador decimal o
 * texto é lido como número, sem separador é lido como unidade inteira.
 *
 * Com `casasMinimas` menor que `casas`, a digitação passa a ser livre, da
 * esquerda para a direita, com a vírgula: o campo mostra `0,00`, aceita até
 * `casas` decimais (`0,115`) e completa até o mínimo ao sair (`12` → `12,00`).
 */
const MAXIMO_DE_DIGITOS = 15;

// O atributo solto (`required`, `title`, ...) tem de cair no <input>, e não
// no invólucro que abriga o prefixo e o sufixo.
defineOptions({ inheritAttrs: false });

const props = withDefaults(
    defineProps<{
        modelValue?: string | number | null;
        casas?: number;
        /** Liga a digitação livre: decimais exibidas no mínimo, até `casas`. */
        casasMinimas?: number;
        prefixo?: string;
        sufixo?: string;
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

const livre = computed(
    () => props.casasMinimas !== undefined && props.casasMinimas < props.casas,
);
const casasMinimas = computed(() => props.casasMinimas ?? props.casas);

const digitos = ref(valorParaDigitos(props.modelValue, props.casas));
const textoLivre = ref(
    valorParaDecimalLivre(props.modelValue, props.casas, casasMinimas.value),
);

const exibicao = computed(() => {
    if (livre.value) return formatarDecimalLivre(textoLivre.value);

    return digitos.value === ''
        ? ''
        : formatarDigitos(digitos.value, props.casas);
});

const valorAtual = (): string => {
    if (livre.value) return decimalLivreParaValor(textoLivre.value);

    return digitos.value === ''
        ? ''
        : digitosParaDecimal(digitos.value, props.casas);
};

watch(
    () => props.modelValue,
    (novo) => {
        if (livre.value) {
            // "12," emite "12": o valor de fora é o mesmo e a vírgula fica.
            const igual =
                (novo ?? '') === ''
                    ? valorAtual() === ''
                    : Number(novo) === Number(valorAtual());

            if (!igual) {
                textoLivre.value = valorParaDecimalLivre(
                    novo,
                    props.casas,
                    casasMinimas.value,
                );
            }

            return;
        }

        const deFora = valorParaDigitos(novo, props.casas);

        if (deFora !== digitos.value) digitos.value = deFora;
    },
);

const emitir = () => {
    emit('update:modelValue', valorAtual());
};

/**
 * O valor do DOM é reescrito na mão porque o campo não usa `v-model`: quando a
 * digitação não muda a exibição (uma letra, por exemplo), o Vue não tem o que
 * re-renderizar e o caractere recusado ficaria na tela.
 */
const sincronizar = (alvo: HTMLInputElement) => {
    alvo.value = exibicao.value;
};

const aoDigitar = (evento: Event) => {
    const alvo = evento.target as HTMLInputElement;

    if (livre.value) {
        let texto = alvo.value;
        const posicao = alvo.selectionStart ?? texto.length;

        // O ponto recém-digitado (teclado em inglês) vale como vírgula; os
        // outros pontos são o separador de milhar da exibição.
        if ((evento as InputEvent).data === '.' && !texto.includes(',')) {
            texto = `${texto.slice(0, posicao - 1)},${texto.slice(posicao)}`;
        }

        textoLivre.value = lerDecimalLivre(
            texto.slice(0, MAXIMO_DE_DIGITOS + 5),
            props.casas,
        );
        sincronizar(alvo);
        emitir();

        return;
    }

    digitos.value = normalizarDigitos(
        somenteDigitos(alvo.value).slice(0, MAXIMO_DE_DIGITOS),
    );

    sincronizar(alvo);
    emitir();
};

const aoColar = (evento: ClipboardEvent) => {
    const texto = evento.clipboardData?.getData('text') ?? '';

    if (texto === '') return;

    evento.preventDefault();

    digitos.value = textoParaDigitos(texto, props.casas).slice(
        0,
        MAXIMO_DE_DIGITOS,
    );

    if (livre.value) {
        textoLivre.value = valorParaDecimalLivre(
            digitos.value === ''
                ? ''
                : digitosParaDecimal(digitos.value, props.casas),
            props.casas,
            casasMinimas.value,
        );
    }

    sincronizar(evento.target as HTMLInputElement);
    emitir();
};

const aoSair = (evento: FocusEvent) => {
    if (!livre.value) return;

    textoLivre.value = completarDecimalLivre(
        textoLivre.value,
        casasMinimas.value,
    );
    sincronizar(evento.target as HTMLInputElement);
    emitir();
};

const placeholderPadrao = computed(() =>
    formatarDigitos('0'.repeat(casasMinimas.value + 1), casasMinimas.value),
);

// O sufixo tem largura variável ("t" a "kg/m³"): a folga à direita acompanha.
const folgaSufixo = computed(() =>
    props.sufixo
        ? { paddingRight: `calc(1rem + ${props.sufixo.length}ch)` }
        : {},
);
</script>

<template>
    <div class="relative w-full">
        <span
            v-if="prefixo"
            class="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted-foreground select-none"
        >
            {{ prefixo }}
        </span>
        <input
            v-bind="$attrs"
            :id="props.id"
            :name="props.name"
            :value="exibicao"
            type="text"
            inputmode="decimal"
            autocomplete="off"
            :placeholder="props.placeholder ?? placeholderPadrao"
            :disabled="props.disabled"
            :readonly="props.readonly"
            :aria-invalid="props.ariaInvalid"
            data-slot="input"
            :class="cn(classesInput, prefixo && 'pl-10', props.class)"
            :style="folgaSufixo"
            @input="aoDigitar"
            @paste="aoColar"
            @blur="aoSair"
        />
        <span
            v-if="sufixo"
            class="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground select-none"
        >
            {{ sufixo }}
        </span>
    </div>
</template>
