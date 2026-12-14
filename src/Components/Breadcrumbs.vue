<script setup lang="ts">
// Sem espaço no cabeçalho, os itens do meio e o último encurtam com "…"; o
// primeiro ("Início") fica inteiro. Com mais de 3 níveis, os níveis antes do
// penúltimo viram um "…" que abre a lista deles.
import { Link } from '@inertiajs/vue3';
import { computed } from 'vue';
import {
    Breadcrumb,
    BreadcrumbEllipsis,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

type Props = {
    breadcrumbs: BreadcrumbItemType[];
};

const props = defineProps<Props>();

/** Quantos níveis aparecem por inteiro antes de recolher o início em "…". */
const MAXIMO_VISIVEL = 3;

const recolhidos = computed(() =>
    props.breadcrumbs.length > MAXIMO_VISIVEL
        ? props.breadcrumbs.slice(0, props.breadcrumbs.length - 2)
        : [],
);

const visiveis = computed(() =>
    recolhidos.value.length > 0
        ? props.breadcrumbs.slice(-2)
        : props.breadcrumbs,
);

/** Módulo do menu usa `href: '#'`: não é destino, só rótulo. */
const temDestino = (item: BreadcrumbItemType) => item.href !== '#';
</script>

<template>
    <Breadcrumb>
        <BreadcrumbList>
            <template v-if="recolhidos.length > 0">
                <BreadcrumbItem class="hidden shrink-0 sm:flex">
                    <DropdownMenu>
                        <DropdownMenuTrigger
                            class="flex items-center rounded-md hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                            aria-label="Mais níveis"
                        >
                            <BreadcrumbEllipsis class="size-6" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <template
                                v-for="(item, index) in recolhidos"
                                :key="index"
                            >
                                <DropdownMenuItem
                                    v-if="temDestino(item)"
                                    as-child
                                >
                                    <Link :href="item.href">{{
                                        item.title
                                    }}</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem v-else disabled>
                                    {{ item.title }}
                                </DropdownMenuItem>
                            </template>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </BreadcrumbItem>
                <BreadcrumbSeparator class="hidden sm:flex" />
            </template>
            <template v-for="(item, index) in visiveis" :key="index">
                <BreadcrumbItem
                    :class="
                        index === visiveis.length - 1
                            ? 'min-w-0 flex-1'
                            : index === 0 && recolhidos.length === 0
                              ? 'hidden shrink-0 sm:flex'
                              : 'hidden min-w-0 sm:flex'
                    "
                >
                    <template v-if="index === visiveis.length - 1">
                        <BreadcrumbPage
                            class="inline-block max-w-[360px] truncate align-bottom"
                            >{{ item.title }}</BreadcrumbPage
                        >
                    </template>
                    <template v-else>
                        <BreadcrumbLink as-child>
                            <Link
                                :href="item.href"
                                class="inline-block max-w-[220px] truncate align-bottom"
                                >{{ item.title }}</Link
                            >
                        </BreadcrumbLink>
                    </template>
                </BreadcrumbItem>
                <BreadcrumbSeparator
                    v-if="index !== visiveis.length - 1"
                    class="hidden sm:flex"
                />
            </template>
        </BreadcrumbList>
    </Breadcrumb>
</template>
