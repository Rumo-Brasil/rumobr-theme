<script setup lang="ts">
import { ref } from 'vue';
import Modal from '@/components/Modal.vue';
import { Button } from '@/components/ui/button';

const modalOpen = ref(false);
const modalPadraoOpen = ref(false);
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Modal</h1>
        <div
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
        >
            <Button @click="modalOpen = true"> Abrir confirmação </Button>
            <Button variant="outline" @click="modalPadraoOpen = true">
                Abrir modal padrão
            </Button>
        </div>

        <!-- Modal no padrão da imagem -->
        <Modal
            v-model:open="modalOpen"
            title="Atenção!"
            variante="confirmacao"
            alinhamentoRodape="centro"
        >
            <template #icon>
                <div
                    class="flex h-16 w-16 items-center justify-center rounded-full bg-marca"
                >
                    <svg
                        class="h-10 w-10"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M12 2L2 20H22L12 2Z"
                            stroke="white"
                            stroke-width="2"
                            fill="none"
                        />
                        <path
                            d="M12 8V12M12 16H12.01"
                            stroke="white"
                            stroke-width="2.5"
                            stroke-linecap="round"
                        />
                    </svg>
                </div>
            </template>
            <div class="flex flex-col gap-2 py-2 text-center">
                <p class="text-muted-foreground">
                    Ao excluir este registro, a ação será permanente.
                </p>
                <p class="text-muted-foreground">Deseja continuar?</p>
            </div>
            <template #footer>
                <Button variant="outline" @click="modalOpen = false">
                    Cancelar
                </Button>
                <Button @click="modalOpen = false"> Confirmar </Button>
            </template>
        </Modal>

        <!-- Modal padrão: título à esquerda, rodapé à direita -->
        <Modal
            v-model:open="modalPadraoOpen"
            title="Editar registro"
            subtitle="Altere os dados e salve."
        >
            <template #footer>
                <Button variant="outline" @click="modalPadraoOpen = false">
                    Cancelar
                </Button>
                <Button @click="modalPadraoOpen = false"> Salvar </Button>
            </template>
        </Modal>
    </div>
</template>
