<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import NavFooter from '@/components/NavFooter.vue';
import NavMain from '@/components/NavMain.vue';
import NavUser from '@/components/NavUser.vue';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';
import AppLogo from './AppLogo.vue';

withDefaults(
    defineProps<{
        /** Itens do menu principal (aceita `children` para submenu). */
        items?: NavItem[];
        /** Itens do rodapé (links externos, ajuda). */
        footerItems?: NavItem[];
        /** Destino do clique na logo. */
        homeHref?: string;
    }>(),
    {
        items: () => [],
        footerItems: () => [],
        homeHref: '/',
    },
);
</script>

<template>
    <!-- Menu grafite flutuante (Direção C+). Recolhido: só ícones. O estado é
         lembrado pelo SidebarProvider (cookie sidebar_state). -->
    <Sidebar collapsible="icon" variant="inset">
        <SidebarHeader class="gap-0 p-0">
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link
                        :href="homeHref"
                        class="flex items-center justify-center px-2 py-8 outline-none"
                    >
                        <slot name="logo">
                            <AppLogo />
                        </slot>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarHeader>

        <SidebarContent class="[scrollbar-width:none] pb-[18px]">
            <NavMain :items="items" />
        </SidebarContent>

        <SidebarFooter>
            <NavFooter v-if="footerItems.length > 0" :items="footerItems" />
            <NavUser />
        </SidebarFooter>
    </Sidebar>
    <slot />
</template>
