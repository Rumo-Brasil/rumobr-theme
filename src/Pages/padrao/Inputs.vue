<script setup lang="ts">
import { ref } from 'vue';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { InputMoeda } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    NativeSelect,
    NativeSelectOption,
} from '@/components/ui/native-select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';

const valor = ref('');
const notificacoes = ref(true);
const tipo = ref('recorrente');
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Campos</h1>

        <form
            class="flex flex-col gap-3 rounded-lg border-2 border-dashed border-(--etiqueta-azul-texto) p-3"
            @submit.prevent
        >
            <div class="grid gap-2">
                <Label for="nome">Nome</Label>
                <Input id="nome" name="nome" placeholder="Digite o nome" />
            </div>
            <div class="grid gap-2">
                <Label for="senha">Senha</Label>
                <Input
                    id="senha"
                    type="password"
                    name="senha"
                    autocomplete="new-password"
                    placeholder="Digite a senha"
                />
            </div>
            <div class="grid gap-2">
                <Label for="valor">Valor (moeda)</Label>
                <InputMoeda id="valor" v-model="valor" />
            </div>
            <div class="grid gap-2">
                <Label for="desabilitado">Desabilitado</Label>
                <Input id="desabilitado" disabled placeholder="Não editável" />
            </div>
            <div class="grid gap-2">
                <Label for="invalido">Com erro</Label>
                <Input
                    id="invalido"
                    aria-invalid="true"
                    placeholder="Valor inválido"
                />
                <p class="text-sm text-erro-texto">Informe um valor válido.</p>
            </div>
            <div class="grid gap-2">
                <Label for="observacao">Observação</Label>
                <Textarea
                    id="observacao"
                    name="observacao"
                    placeholder="Digite a observação"
                />
            </div>
            <div class="grid gap-2">
                <Label for="uf">Estado (select nativo)</Label>
                <NativeSelect id="uf">
                    <NativeSelectOption value="">Selecione</NativeSelectOption>
                    <NativeSelectOption value="SP"
                        >São Paulo</NativeSelectOption
                    >
                    <NativeSelectOption value="RJ"
                        >Rio de Janeiro</NativeSelectOption
                    >
                </NativeSelect>
            </div>
            <div class="grid gap-2">
                <Label>Tipo de faturamento</Label>
                <RadioGroup v-model="tipo">
                    <Label class="flex items-center gap-2">
                        <RadioGroupItem value="pontual" /> Faturamento pontual
                    </Label>
                    <Label class="flex items-center gap-2">
                        <RadioGroupItem value="recorrente" /> Faturamento
                        recorrente
                    </Label>
                </RadioGroup>
            </div>
            <div class="grid gap-2">
                <Label class="flex items-center gap-2">
                    <Checkbox id="exito" name="exito" /> Faturamento com êxito
                </Label>
                <Label class="flex items-center gap-2">
                    <Switch v-model="notificacoes" /> Receber notificações
                </Label>
            </div>
        </form>
    </div>
</template>
