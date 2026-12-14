<script setup lang="ts">
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableEmpty,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

const linhas = [
    {
        id: 1,
        nome: 'Transportes Alfa',
        situacao: 'sucesso',
        rotulo: 'Conforme',
        valor: 'R$ 1.250,00',
    },
    {
        id: 2,
        nome: 'Logística Beta',
        situacao: 'alerta',
        rotulo: 'Pendente',
        valor: 'R$ 980,50',
    },
    {
        id: 3,
        nome: 'Rodovias Gama',
        situacao: 'erro',
        rotulo: 'Ocorrência',
        valor: 'R$ 3.410,90',
    },
] as const;
</script>

<template>
    <div
        class="flex min-w-60 flex-col gap-4 rounded-card bg-card p-6 shadow-card"
    >
        <h1 class="text-3xl font-bold">Tabelas</h1>

        <Card class="overflow-x-auto p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Situação</TableHead>
                        <TableHead>Valor</TableHead>
                        <TableHead>Ações</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow v-for="linha in linhas" :key="linha.id">
                        <TableCell>{{ linha.nome }}</TableCell>
                        <TableCell>
                            <Badge :variant="linha.situacao">{{
                                linha.rotulo
                            }}</Badge>
                        </TableCell>
                        <TableCell>{{ linha.valor }}</TableCell>
                        <TableCell>
                            <Button variant="link" size="compacto"
                                >Detalhes</Button
                            >
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </Card>

        <h2 class="text-lg font-semibold">Tabela vazia</h2>
        <Card class="overflow-x-auto p-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Situação</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableEmpty :colspan="2"
                        >Nenhum registro encontrado</TableEmpty
                    >
                </TableBody>
            </Table>
        </Card>
    </div>
</template>
