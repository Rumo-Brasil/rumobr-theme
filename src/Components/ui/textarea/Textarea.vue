<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { useVModel } from '@vueuse/core';
import { ref } from 'vue';
import { classesInput } from '@/components/ui/input/estilos';
import { cn } from '@/lib/utils';

const props = defineProps<{
    defaultValue?: string | number;
    modelValue?: string | number;
    class?: HTMLAttributes['class'];
}>();

const emits = defineEmits<{
    (e: 'update:modelValue', payload: string | number): void;
}>();

const modelValue = useVModel(props, 'modelValue', emits, {
    passive: true,
    defaultValue: props.defaultValue,
});

const campo = ref<HTMLTextAreaElement | null>(null);

// Quem usa `ref` no componente (ex.: foco ao abrir o modal) chama `focus()`.
defineExpose({ focus: () => campo.value?.focus() });
</script>

<template>
    <textarea
        ref="campo"
        v-model="modelValue"
        data-slot="textarea"
        :class="cn(classesInput, 'h-auto min-h-20 resize-y py-2', props.class)"
    />
</template>
