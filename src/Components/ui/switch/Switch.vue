<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { SwitchRootEmits, SwitchRootProps } from 'reka-ui';
import { reactiveOmit } from '@vueuse/core';
import { SwitchRoot, SwitchThumb, useForwardPropsEmits } from 'reka-ui';
import { cn } from '@/lib/utils';

const props = defineProps<
    SwitchRootProps & { class?: HTMLAttributes['class'] }
>();
const emits = defineEmits<SwitchRootEmits>();

const delegatedProps = reactiveOmit(props, 'class');
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
    <SwitchRoot
        v-bind="forwarded"
        data-slot="switch"
        :class="
            cn(
                'peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] focus-visible:ring-marca/50 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-marca data-[state=unchecked]:bg-gray-300',
                props.class,
            )
        "
    >
        <SwitchThumb
            data-slot="switch-thumb"
            class="pointer-events-none block size-4 rounded-full bg-white ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
        />
    </SwitchRoot>
</template>
