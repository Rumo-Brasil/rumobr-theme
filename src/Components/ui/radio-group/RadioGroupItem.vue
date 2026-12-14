<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { RadioGroupItemProps } from 'reka-ui';
import { Circle } from 'lucide-vue-next';
import { reactiveOmit } from '@vueuse/core';
import { RadioGroupIndicator, RadioGroupItem, useForwardProps } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = defineProps<
    RadioGroupItemProps & { class?: HTMLAttributes['class'] }
>();

const delegatedProps = reactiveOmit(props, 'class');
const forwarded = useForwardProps(delegatedProps);
</script>

<template>
    <RadioGroupItem
        v-bind="forwarded"
        data-slot="radio-group-item"
        :class="
            cn(
                'aspect-square size-4 shrink-0 rounded-full border border-gray-300 text-marca shadow-xs transition-shadow outline-none focus-visible:ring-[3px] focus-visible:ring-marca/50 disabled:cursor-not-allowed disabled:opacity-50',
                props.class,
            )
        "
    >
        <RadioGroupIndicator
            data-slot="radio-group-indicator"
            class="relative flex items-center justify-center"
        >
            <Circle
                class="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-marca text-marca"
            />
        </RadioGroupIndicator>
    </RadioGroupItem>
</template>
