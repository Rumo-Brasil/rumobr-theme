<script setup lang="ts">
import { Calendar as CalendarIcon } from 'lucide-vue-next';
import { DatePicker } from 'v-calendar';
import 'v-calendar/style.css';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import type { HTMLAttributes } from 'vue';
import { cn } from '@/lib/utils';
import { somenteDigitos } from '@/Utils/Numero';
import { classesInput } from './estilos';

/**
 * Campo de data única em dd/mm/aaaa.
 *
 * CONTRATO: a tela mostra `dd/mm/aaaa`; o `v-model` devolve `Y-m-d`, que é o
 * que as regras `date_format:Y-m-d` dos FormRequests esperam. Campo vazio ou
 * data impossível devolvem `""`.
 *
 * NÃO É `<input type="date">`: o campo nativo é renderizado no idioma do
 * sistema operacional, e num Windows em inglês aparece `mm/dd/aaaa`. Não há
 * configuração que force o formato, por isso a máscara é escrita aqui.
 *
 * O calendário é o `DatePicker` do v-calendar, o mesmo que o
 * `DateRangePicker.vue` usa para período — nenhuma biblioteca nova entrou.
 */
// O atributo solto (`required`, `title`, ...) tem de cair no <input>, e não
// no invólucro que abriga o prefixo, o sufixo ou o calendário.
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

const mascarar = (valor: string): string => {
    const digitos = somenteDigitos(valor).slice(0, 8);

    return digitos
        .replace(/^(\d{2})(\d)/, '$1/$2')
        .replace(/^(\d{2})\/(\d{2})(\d)/, '$1/$2/$3');
};

/** `10/11/2022` vira `2022-11-10`. Data impossível (31/02) devolve `''`. */
const textoParaIso = (texto: string): string => {
    const partes = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

    if (!partes) return '';

    const dia = Number(partes[1]);
    const mes = Number(partes[2]);
    const ano = Number(partes[3]);
    const data = new Date(ano, mes - 1, dia);

    const existe =
        data.getFullYear() === ano &&
        data.getMonth() === mes - 1 &&
        data.getDate() === dia;

    return existe ? `${partes[3]}-${partes[2]}-${partes[1]}` : '';
};

const isoParaTexto = (iso: string): string => {
    const partes = iso.slice(0, 10).match(/^(\d{4})-(\d{2})-(\d{2})$/);

    return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : '';
};

const texto = ref(isoParaTexto(props.modelValue ?? ''));

watch(
    () => props.modelValue,
    (novo) => {
        const iso = novo ?? '';

        // Não reescreve o que está sendo digitado: enquanto o texto ainda não
        // forma uma data, o campo já devolveu '' e o pai reflete esse ''.
        if (iso === textoParaIso(texto.value)) return;

        texto.value = isoParaTexto(iso);
    },
);

const invalido = computed(
    () => texto.value.length === 10 && textoParaIso(texto.value) === '',
);

const emitir = () => emit('update:modelValue', textoParaIso(texto.value));

const aoDigitar = (evento: Event) => {
    const alvo = evento.target as HTMLInputElement;

    texto.value = mascarar(alvo.value);
    alvo.value = texto.value;
    emitir();
};

/** Aceita `10/11/2022`, `10-11-2022` e `2022-11-10`. */
const aoColar = (evento: ClipboardEvent) => {
    const colado = (evento.clipboardData?.getData('text') ?? '').trim();

    if (colado === '') return;

    evento.preventDefault();

    const iso = colado.match(/^(\d{4})[-/](\d{2})[-/](\d{2})$/);

    texto.value = iso
        ? `${iso[3]}/${iso[2]}/${iso[1]}`
        : mascarar(colado.replace(/[.-]/g, '/'));

    (evento.target as HTMLInputElement).value = texto.value;
    emitir();
};

// ── Calendário ───────────────────────────────────────────────────────────────

const aberto = ref(false);
const raiz = ref<HTMLElement | null>(null);

const dataSelecionada = computed<Date | null>(() => {
    const iso = textoParaIso(texto.value);

    if (iso === '') return null;

    const [ano, mes, dia] = iso.split('-').map(Number);

    return new Date(ano, mes - 1, dia, 12, 0, 0, 0);
});

const escolherNoCalendario = (data: Date | null) => {
    if (!data) return;

    const doisDigitos = (numero: number) => String(numero).padStart(2, '0');

    texto.value = `${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}/${data.getFullYear()}`;
    emitir();
    aberto.value = false;
};

const alternarCalendario = () => {
    if (props.disabled || props.readonly) return;

    aberto.value = !aberto.value;
};

const fecharAoClicarFora = (evento: MouseEvent) => {
    if (raiz.value && !raiz.value.contains(evento.target as Node)) {
        aberto.value = false;
    }
};

onMounted(() => document.addEventListener('mousedown', fecharAoClicarFora));
onUnmounted(() =>
    document.removeEventListener('mousedown', fecharAoClicarFora),
);
</script>

<template>
    <div ref="raiz" class="relative w-full">
        <input
            v-bind="$attrs"
            :id="props.id"
            :name="props.name"
            :value="texto"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            maxlength="10"
            :placeholder="props.placeholder ?? 'dd/mm/aaaa'"
            :disabled="props.disabled"
            :readonly="props.readonly"
            :aria-invalid="props.ariaInvalid || invalido"
            data-slot="input"
            :class="cn(classesInput, 'pr-9', props.class)"
            @input="aoDigitar"
            @paste="aoColar"
        />
        <button
            type="button"
            tabindex="-1"
            :disabled="props.disabled || props.readonly"
            class="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Abrir calendário"
            @click="alternarCalendario"
        >
            <CalendarIcon class="size-4" />
        </button>

        <Transition name="calendario-fade">
            <div
                v-show="aberto"
                class="absolute top-full left-0 z-[200] mt-1 rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-xl"
            >
                <DatePicker
                    :model-value="dataSelecionada"
                    is-inline
                    locale="pt-BR"
                    color="orange"
                    class="border-0"
                    @update:model-value="escolherNoCalendario"
                />
            </div>
        </Transition>

        <p v-if="invalido" class="mt-1 text-xs text-destructive">
            Data inválida.
        </p>
    </div>
</template>

<style scoped>
/* O v-calendar só aceita cor por variável própria; aqui ela aponta para o
   token da marca, sem hexadecimal no arquivo. */
:deep(.vc-orange) {
    --vc-accent-50: color-mix(in srgb, var(--marca) 8%, white);
    --vc-accent-100: color-mix(in srgb, var(--marca) 16%, white);
    --vc-accent-200: color-mix(in srgb, var(--marca) 28%, white);
    --vc-accent-300: color-mix(in srgb, var(--marca) 45%, white);
    --vc-accent-400: color-mix(in srgb, var(--marca) 70%, white);
    --vc-accent-500: var(--marca);
    --vc-accent-600: var(--marca);
    --vc-accent-700: color-mix(in srgb, var(--marca) 80%, black);
    --vc-accent-800: color-mix(in srgb, var(--marca) 65%, black);
    --vc-accent-900: color-mix(in srgb, var(--marca) 50%, black);
}

:deep(.vc-highlight-bg-solid) {
    background-color: var(--marca);
}

:deep(.vc-day-content) {
    font-weight: 400;
}

:deep(.vc-highlight-content-solid) {
    font-weight: 700;
}

.calendario-fade-enter-active,
.calendario-fade-leave-active {
    transition: opacity 0.12s ease;
}

.calendario-fade-enter-from,
.calendario-fade-leave-to {
    opacity: 0;
}
</style>
