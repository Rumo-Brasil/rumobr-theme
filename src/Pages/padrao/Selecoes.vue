<script setup lang="ts">
import { ref } from 'vue';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const cidade = ref('sp');
const aba = ref('todos');
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Seleções e abas</h1>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Select</h2>
            <Select v-model="cidade">
                <SelectTrigger class="w-64">
                    <SelectValue placeholder="Selecione a cidade" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="sp">São Paulo</SelectItem>
                    <SelectItem value="rj">Rio de Janeiro</SelectItem>
                    <SelectItem value="df">Brasília</SelectItem>
                </SelectContent>
            </Select>
        </section>

        <section
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <h2 class="text-lg font-semibold">Abas</h2>
            <Tabs v-model="aba">
                <TabsList>
                    <TabsTrigger value="todos">Todos</TabsTrigger>
                    <TabsTrigger value="pendentes">Pendentes</TabsTrigger>
                    <TabsTrigger value="concluidos">Concluídos</TabsTrigger>
                </TabsList>
                <TabsContent value="todos" class="pt-3"
                    >Todos os registros.</TabsContent
                >
                <TabsContent value="pendentes" class="pt-3"
                    >Registros pendentes.</TabsContent
                >
                <TabsContent value="concluidos" class="pt-3"
                    >Registros concluídos.</TabsContent
                >
            </Tabs>
        </section>
    </div>
</template>
