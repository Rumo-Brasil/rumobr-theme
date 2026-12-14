<script setup lang="ts">
import { Printer } from 'lucide-vue-next';
import { ref } from 'vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ToggleGroupItem, ToggleGroupRoot } from '@/components/ui/toggle-group';

const variantes = [
    'default',
    'secondary',
    'outline',
    'escuro',
    'cinza',
    'ghost',
    'destructive',
    'link',
] as const;

const tamanhos = ['sm', 'default', 'lg', 'compacto'] as const;

const badges = [
    'sucesso',
    'alerta',
    'erro',
    'marca',
    'neutro',
    'default',
    'secondary',
    'destructive',
    'outline',
] as const;

const modo = ref('grafico');
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Botões</h1>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Variantes</h2>
            <div class="flex flex-wrap items-center gap-3">
                <Button v-for="v in variantes" :key="v" :variant="v">
                    <Printer v-if="v === 'escuro'" />
                    {{ v }}
                </Button>
            </div>
        </section>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Tamanhos</h2>
            <div class="flex flex-wrap items-center gap-3">
                <Button v-for="t in tamanhos" :key="t" :size="t">{{
                    t
                }}</Button>
                <Button size="icon" variant="outline" aria-label="Imprimir">
                    <Printer />
                </Button>
                <Button size="icon-sm" variant="outline" aria-label="Imprimir">
                    <Printer />
                </Button>
            </div>
        </section>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Estados</h2>
            <div class="flex flex-wrap items-center gap-3">
                <Button disabled>Desabilitado</Button>
                <Button variant="outline" disabled>Desabilitado</Button>
                <Button variant="cinza" disabled title="Motivo do bloqueio">
                    Cinza bloqueado
                </Button>
            </div>
        </section>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Selos de situação (Badge)</h2>
            <div class="flex flex-wrap items-center gap-3">
                <Badge v-for="b in badges" :key="b" :variant="b">{{ b }}</Badge>
            </div>
        </section>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Botão segmentado</h2>
            <ToggleGroupRoot v-model="modo" type="single">
                <ToggleGroupItem value="grafico">Gráfico</ToggleGroupItem>
                <ToggleGroupItem value="card">Card</ToggleGroupItem>
            </ToggleGroupRoot>
        </section>
    </div>
</template>
