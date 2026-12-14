<script setup lang="ts">
import type { UrlMethodPair } from '@inertiajs/core';
import { Link } from '@inertiajs/vue3';
import { ChevronDown } from 'lucide-vue-next';
import { computed, ref, onMounted } from 'vue';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarGroup,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSubItem,
    SidebarMenuSubButton,
    useSidebar,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/composables/useCurrentUrl';

const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
const { state, isMobile } = useSidebar();
// Na gaveta do celular o menu é sempre o completo, mesmo com o menu do
// computador recolhido.
const recolhido = computed(
    () => state.value === 'collapsed' && !isMobile.value,
);

const props = defineProps<{
    items: any[];
}>();
const openMenu = ref<string | null>(null);

function toggle(title: string) {
    openMenu.value = openMenu.value === title ? null : title;
}

const checkActiveChild = () => {
    props.items.forEach((item) => {
        if (item.children) {
            const hasActiveChild = item.children.some(
                (child: {
                    href: NonNullable<string | UrlMethodPair | undefined>;
                }) => isCurrentOrParentUrl(child.href),
            );
            if (hasActiveChild) {
                openMenu.value = item.title;
            }
        }
    });
};

onMounted(() => {
    checkActiveChild();
});
</script>

<template>
    <SidebarGroup class="px-2.5 py-0">
        <SidebarMenu class="gap-0.5">
            <SidebarMenuItem v-for="item in items" :key="item.title">
                <template v-if="item.children && item.children.length > 0">
                    <DropdownMenu v-if="recolhido">
                        <DropdownMenuTrigger as-child>
                            <SidebarMenuButton
                                :tooltip="item.title"
                                :is-active="
                                    item.children.some((c: any) =>
                                        isCurrentOrParentUrl(c.href),
                                    )
                                "
                            >
                                <component :is="item.icon" />
                                <span>{{ item.title }}</span>
                            </SidebarMenuButton>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                            side="right"
                            align="start"
                            class="min-w-48"
                        >
                            <DropdownMenuItem
                                v-for="child in item.children"
                                :key="child.title"
                                :as-child="true"
                            >
                                <Link
                                    :href="child.href"
                                    class="flex items-center gap-2"
                                >
                                    <component
                                        :is="child.icon"
                                        class="h-4 w-4"
                                    />
                                    <span>{{ child.title }}</span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <SidebarMenuButton
                        v-else
                        @click="toggle(item.title)"
                        :tooltip="item.title"
                    >
                        <component :is="item.icon" />
                        <span>{{ item.title }}</span>
                        <ChevronDown
                            class="ml-auto size-[15px]! opacity-50 transition-transform duration-200"
                            :class="{ 'rotate-180': openMenu === item.title }"
                        />
                    </SidebarMenuButton>

                    <div
                        v-if="!recolhido && openMenu === item.title"
                        class="mt-0.5 mb-2 ml-[22px] flex flex-col gap-0.5 border-l border-(--grafite-linha) pl-2"
                    >
                        <SidebarMenuSubItem
                            v-for="child in item.children"
                            :key="child.title"
                            class="list-none"
                        >
                            <SidebarMenuSubButton
                                as-child
                                :is-active="isCurrentOrParentUrl(child.href)"
                            >
                                <Link :href="child.href">
                                    <component :is="child.icon" />
                                    <span>{{ child.title }}</span>
                                </Link>
                            </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                    </div>
                </template>

                <template v-else>
                    <SidebarMenuButton
                        as-child
                        :is-active="isCurrentUrl(item.href)"
                        :tooltip="item.title"
                    >
                        <Link :href="item.href">
                            <component :is="item.icon" />
                            <span>{{ item.title }}</span>
                        </Link>
                    </SidebarMenuButton>
                </template>
            </SidebarMenuItem>
        </SidebarMenu>
    </SidebarGroup>
</template>
