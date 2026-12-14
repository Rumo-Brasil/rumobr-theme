<script setup lang="ts">
import AlertGeral from '@/components/AlertGeral.vue';
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Alertas</h1>
        <div
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <AlertGeral
                variant="info"
                title="Informação"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />

            <AlertGeral
                variant="warning"
                title="Alerta"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />

            <AlertGeral
                variant="success"
                title="Sucesso"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />

            <AlertGeral
                variant="destructive"
                title="Erro"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
        </div>
    </div>
</template>
