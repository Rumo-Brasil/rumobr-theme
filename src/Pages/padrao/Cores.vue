<script setup lang="ts">
import { onMounted, ref } from 'vue';

/**
 * Amostra de cor do design system.
 *
 * O valor exibido é LIDO do CSS em tempo de execução, nunca escrito à mão.
 * A versão anterior desta página trazia o hexadecimal da marca digitado ao lado de um
 * quadrado `bg-primary` que, na época, era preto — a documentação visual
 * contradizia o código e ninguém percebeu, porque não havia rota para cá.
 */
interface Token {
    /** Variável CSS declarada em resources/css/app.css */
    variavel: string;
    /** Classe utilitária que o Tailwind gera a partir dela */
    classe: string;
    /** Para que serve, em linguagem de quem usa */
    uso: string;
}

const marca: Token[] = [
    {
        variavel: '--marca',
        classe: 'bg-marca',
        uso: 'Cor principal da marca. Ações primárias, destaques, estado ativo.',
    },
    {
        variavel: '--marca-cinza',
        classe: 'bg-marca-cinza',
        uso: 'Cinza institucional. Menu lateral, textos de apoio.',
    },
    {
        variavel: '--marca-cinza-claro',
        classe: 'bg-marca-cinza-claro',
        uso: 'Fundos sutis, separadores, trilhos de componente.',
    },
];

const semanticos: Token[] = [
    {
        variavel: '--primary',
        classe: 'bg-primary',
        uso: 'Aponta para a marca. Botão padrão, checkbox marcado, badge.',
    },
    {
        variavel: '--ring',
        classe: 'bg-ring',
        uso: 'Anel de foco. Aponta para a marca.',
    },
    {
        variavel: '--destructive',
        classe: 'bg-destructive',
        uso: 'Ações destrutivas e mensagens de erro.',
    },
    {
        variavel: '--muted',
        classe: 'bg-muted',
        uso: 'Fundos neutros, placeholders de carregamento.',
    },
    { variavel: '--border', classe: 'bg-border', uso: 'Bordas padrão.' },
    {
        variavel: '--background',
        classe: 'bg-background',
        uso: 'Fundo da página.',
    },
    {
        variavel: '--foreground',
        classe: 'bg-foreground',
        uso: 'Cor do texto principal.',
    },
];

const marcaDerivados: Token[] = [
    {
        variavel: '--marca-hover',
        classe: 'bg-marca-hover',
        uso: 'Marca em estado de passagem do mouse.',
    },
    {
        variavel: '--marca-texto',
        classe: 'bg-marca-texto',
        uso: 'Marca para texto pequeno, com contraste de leitura.',
    },
    {
        variavel: '--marca-suave',
        classe: 'bg-marca-suave',
        uso: 'Fundo claro da marca: selo, destaque de linha.',
    },
    {
        variavel: '--marca-linha',
        classe: 'bg-marca-linha',
        uso: 'Borda sobre fundo suave da marca.',
    },
];

const paletaQuente: Token[] = [
    {
        variavel: '--moldura',
        classe: 'bg-moldura',
        uso: 'Moldura da página, atrás dos cards.',
    },
    {
        variavel: '--linha',
        classe: 'bg-linha',
        uso: 'Divisória fina dentro do card.',
    },
    {
        variavel: '--trilho',
        classe: 'bg-trilho',
        uso: 'Trilho de barra de progresso e de seletor.',
    },
    {
        variavel: '--texto-suave',
        classe: 'bg-texto-suave',
        uso: 'Texto de apoio, rótulo secundário.',
    },
];

const grafite: Token[] = [
    {
        variavel: '--grafite',
        classe: 'bg-grafite',
        uso: 'Fundo escuro de destaque: balão de ajuda, aba ativa, botão escuro.',
    },
    {
        variavel: '--grafite-2',
        classe: 'bg-grafite-2',
        uso: 'Grafite em passagem do mouse.',
    },
    {
        variavel: '--grafite-texto',
        classe: 'bg-grafite-texto',
        uso: 'Texto sobre grafite.',
    },
    {
        variavel: '--grafite-suave',
        classe: 'bg-grafite-suave',
        uso: 'Texto secundário sobre grafite.',
    },
];

const status: Token[] = [
    {
        variavel: '--sucesso',
        classe: 'bg-sucesso',
        uso: 'Conforme, concluído.',
    },
    {
        variavel: '--sucesso-suave',
        classe: 'bg-sucesso-suave',
        uso: 'Fundo de selo e aviso de sucesso.',
    },
    {
        variavel: '--sucesso-texto',
        classe: 'bg-sucesso-texto',
        uso: 'Texto de sucesso.',
    },
    { variavel: '--erro', classe: 'bg-erro', uso: 'Ocorrência, erro.' },
    {
        variavel: '--erro-suave',
        classe: 'bg-erro-suave',
        uso: 'Fundo de selo e aviso de erro.',
    },
    {
        variavel: '--erro-texto',
        classe: 'bg-erro-texto',
        uso: 'Texto de erro.',
    },
    { variavel: '--alerta', classe: 'bg-alerta', uso: 'Pendente, atenção.' },
    {
        variavel: '--alerta-suave',
        classe: 'bg-alerta-suave',
        uso: 'Fundo de selo e aviso de atenção.',
    },
    {
        variavel: '--alerta-texto',
        classe: 'bg-alerta-texto',
        uso: 'Texto de atenção.',
    },
];

const dicionario: Token[] = [
    {
        variavel: '--cor-interno',
        classe: 'bg-cor-interno',
        uso: 'Operação interna.',
    },
    {
        variavel: '--cor-exportacao',
        classe: 'bg-cor-exportacao',
        uso: 'Operação de exportação.',
    },
    {
        variavel: '--cor-regime-normal',
        classe: 'bg-cor-regime-normal',
        uso: 'Regime normal: Lucro Real (azul base).',
    },
    {
        variavel: '--cor-lucro-presumido',
        classe: 'bg-cor-lucro-presumido',
        uso: 'Lucro Presumido (azul claro).',
    },
    {
        variavel: '--cor-lucro-arbitrado',
        classe: 'bg-cor-lucro-arbitrado',
        uso: 'Lucro Arbitrado (azul escuro).',
    },
    {
        variavel: '--cor-simples-hibrido',
        classe: 'bg-cor-simples-hibrido',
        uso: 'Simples Nacional híbrido.',
    },
    {
        variavel: '--cor-simples-normal',
        classe: 'bg-cor-simples-normal',
        uso: 'Simples Nacional.',
    },
    { variavel: '--cor-mei', classe: 'bg-cor-mei', uso: 'MEI.' },
    { variavel: '--cor-tac', classe: 'bg-cor-tac', uso: 'TAC.' },
    {
        variavel: '--cor-sem-classificacao',
        classe: 'bg-cor-sem-classificacao',
        uso: 'Sem classificação.',
    },
];

const categoriaProduto: Token[] = [
    {
        variavel: '--cor-categoria-1',
        classe: 'bg-cor-categoria-1',
        uso: 'Categoria de produto 1 (grafite mais escuro; maior bloco agro).',
    },
    {
        variavel: '--cor-categoria-2',
        classe: 'bg-cor-categoria-2',
        uso: 'Categoria de produto 2 (grafite).',
    },
    {
        variavel: '--cor-categoria-3',
        classe: 'bg-cor-categoria-3',
        uso: 'Categoria de produto 3 (grafite médio).',
    },
    {
        variavel: '--cor-categoria-4',
        classe: 'bg-cor-categoria-4',
        uso: 'Categoria de produto 4 (cinza).',
    },
    {
        variavel: '--cor-categoria-5',
        classe: 'bg-cor-categoria-5',
        uso: 'Categoria de produto 5 (cinza claro; não agro).',
    },
    {
        variavel: '--cor-categoria-6',
        classe: 'bg-cor-categoria-6',
        uso: 'Categoria de produto 6 (cinza mais claro; Outros).',
    },
];

const etiquetas = [
    'laranja',
    'ambar',
    'rosa',
    'vermelho',
    'azul',
    'celeste',
    'verde-agua',
    'violeta',
    'roxo',
    'cinza',
] as const;

const grupos = [
    {
        titulo: 'Cores da marca',
        apoio: 'Definidas uma única vez em resources/css/app.css. Nunca escreva o hexadecimal direto em um .vue.',
        tokens: [...marca, ...marcaDerivados],
    },
    {
        titulo: 'Paleta quente e grafite',
        apoio: 'Moldura da página, divisórias e o grafite dos elementos de destaque.',
        tokens: [...paletaQuente, ...grafite],
    },
    {
        titulo: 'Status',
        apoio: 'Verde, vermelho e amarelo só existem para status. Cada um tem fundo suave e texto.',
        tokens: status,
    },
    {
        titulo: 'Categoria de produto',
        apoio: 'Só grafite e cinza: vermelho é status e verde-água é exportação, então não entram em categoria. O mapa de produtos do Faturamento e as etiquetas da Auditoria de custos usam estes tokens.',
        tokens: categoriaProduto,
    },
    {
        titulo: 'Dicionário de cores por significado',
        apoio: 'Regime (normal em azul, Simples em violeta) e natureza da operação. Nenhum deles usa verde ou vermelho.',
        tokens: dicionario,
    },
    {
        titulo: 'Tokens semânticos',
        apoio: 'Descrevem a função, não a cor. Prefira estes: se a marca mudar, tudo acompanha sozinho.',
        tokens: semanticos,
    },
];

const valores = ref<Record<string, string>>({});

/** Lê o valor efetivamente aplicado pelo navegador para cada variável. */
function lerValores(tokens: Token[]) {
    const estilo = getComputedStyle(document.documentElement);
    for (const token of tokens) {
        valores.value[token.variavel] =
            estilo.getPropertyValue(token.variavel).trim() || '(não definida)';
    }
}

onMounted(() =>
    lerValores([
        ...marca,
        ...marcaDerivados,
        ...paletaQuente,
        ...grafite,
        ...status,
        ...dicionario,
        ...categoriaProduto,
        ...semanticos,
    ]),
);
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-8 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Cores</h1>
        <section v-for="grupo in grupos" :key="grupo.titulo">
            <h2 class="mb-1 text-xl font-semibold">{{ grupo.titulo }}</h2>
            <p class="mb-4 text-sm text-muted-foreground">
                {{ grupo.apoio }}
            </p>

            <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div
                    v-for="token in grupo.tokens"
                    :key="token.variavel"
                    class="flex gap-3 rounded-card bg-card p-3 shadow-card"
                >
                    <div
                        :class="[
                            token.classe,
                            'h-16 w-16 shrink-0 rounded-md border border-border',
                        ]"
                    ></div>
                    <div class="min-w-0">
                        <p class="font-mono text-sm font-medium">
                            {{ token.classe }}
                        </p>
                        <p class="font-mono text-xs text-muted-foreground">
                            {{ token.variavel }}: {{ valores[token.variavel] }}
                        </p>
                        <p class="mt-1 text-xs">{{ token.uso }}</p>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <h2 class="mb-1 text-xl font-semibold">Etiquetas por categoria</h2>
            <p class="mb-4 text-sm text-muted-foreground">
                Fundo claro e texto do mesmo tom. Só para categoria sem
                significado de status.
            </p>
            <div class="flex flex-wrap gap-2">
                <span
                    v-for="nome in etiquetas"
                    :key="nome"
                    class="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    :style="{
                        backgroundColor: `var(--etiqueta-${nome}-fundo)`,
                        color: `var(--etiqueta-${nome}-texto)`,
                    }"
                >
                    {{ nome }}
                </span>
            </div>
        </section>

        <section>
            <h2 class="mb-1 text-xl font-semibold">Tipografia</h2>
            <p class="mb-4 text-sm text-muted-foreground">
                Geist para texto e Geist Mono para código e números alinhados.
            </p>
            <div class="rounded-card bg-card p-4 shadow-card">
                <p class="text-2xl font-semibold">Geist — Apuração de CBS</p>
                <p class="mt-1 text-sm">
                    Texto de corpo em Geist, quatro pesos disponíveis.
                </p>
                <p class="mt-2 font-mono text-sm">Geist Mono — 1.234,56</p>
            </div>
        </section>

        <section
            class="rounded-lg border border-destructive/30 bg-destructive/5 p-4"
        >
            <h3 class="mb-2 font-semibold">O que não fazer</h3>
            <div class="grid gap-4 text-sm md:grid-cols-2">
                <div>
                    <p class="mb-1 font-medium text-destructive">Errado</p>
                    <pre
                        class="overflow-x-auto rounded bg-muted p-2 text-xs"
                    ><code>&lt;button class="bg-[#...]"&gt;
&lt;div style="background: #...;"&gt;</code></pre>
                </div>
                <div>
                    <p class="mb-1 font-medium">Certo</p>
                    <pre
                        class="overflow-x-auto rounded bg-muted p-2 text-xs"
                    ><code>&lt;Button&gt;
&lt;div class="bg-marca-cinza"&gt;</code></pre>
                </div>
            </div>
        </section>
    </div>
</template>
