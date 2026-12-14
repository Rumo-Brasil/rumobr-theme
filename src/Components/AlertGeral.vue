<script setup lang="ts">
import { Info, CircleAlert, CircleCheck, CircleX } from 'lucide-vue-next';
import { computed } from 'vue';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type Props = {
    variant: 'info' | 'warning' | 'success' | 'destructive' | 'error';
    title: string;
    description?: string;
};

const props = defineProps<Props>();

const iconConfig = computed(() => {
    const configs = {
        info: {
            icon: Info,
            borderColor: 'border-(--etiqueta-azul-texto)/40',
            bgColor: 'bg-(--etiqueta-azul-fundo)',
            iconColor: 'text-(--etiqueta-azul-texto)',
        },
        warning: {
            icon: CircleAlert,
            borderColor: 'border-marca-linha',
            bgColor: 'bg-marca-suave',
            iconColor: 'text-marca',
        },
        success: {
            icon: CircleCheck,
            borderColor: 'border-sucesso',
            bgColor: 'bg-sucesso-suave',
            iconColor: 'text-sucesso-texto',
        },
        destructive: {
            icon: CircleX,
            borderColor: 'border-erro',
            bgColor: 'bg-erro-suave',
            iconColor: 'text-erro-texto',
        },
        error: {
            icon: CircleX,
            borderColor: 'border-erro',
            bgColor: 'bg-erro-suave',
            iconColor: 'text-erro-texto',
        },
    };
    return configs[props.variant as keyof typeof configs] ?? configs.info;
});

const alertVariant = computed<'destructive' | 'default'>(() =>
    props.variant === 'destructive' || props.variant === 'error'
        ? 'destructive'
        : 'default',
);

const IconComponent = computed(() => iconConfig.value.icon);
</script>

<template>
    <Alert
        :variant="alertVariant"
        :class="[iconConfig.borderColor, iconConfig.bgColor]"
    >
        <component
            :is="IconComponent"
            :class="['h-6 w-6', iconConfig.iconColor]"
        />
        <div class="flex flex-wrap items-start gap-3">
            <div class="flex min-w-48 flex-1 flex-col gap-1">
                <AlertTitle class="line-clamp-none">{{ title }}</AlertTitle>
                <AlertDescription v-if="description">
                    {{ description }}
                </AlertDescription>
                <AlertDescription v-else-if="$slots.description">
                    <slot name="description" />
                </AlertDescription>
                <AlertDescription v-else-if="$slots.default">
                    <slot />
                </AlertDescription>
            </div>
            <div v-if="$slots.acao" class="shrink-0">
                <slot name="acao" />
            </div>
        </div>
    </Alert>
</template>
