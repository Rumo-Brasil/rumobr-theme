<script setup lang="ts">
import AppLogoIcon from '@/components/AppLogoIcon.vue';
</script>

<template>
    <div class="flex items-center gap-2 text-sidebar-foreground">
        <div
            class="flex aspect-square size-8 items-center justify-center rounded-md bg-marca text-marca-foreground"
        >
            <AppLogoIcon class="size-5 fill-current" />
        </div>
        <span
            class="truncate text-sm leading-tight font-semibold group-data-[collapsible=icon]:hidden"
            >Nome do sistema</span
        >
    </div>
</template>
