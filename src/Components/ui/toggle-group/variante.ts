import type { InjectionKey, Ref } from 'vue';

export type VarianteToggleGroup = 'padrao' | 'pilula';

/** Do Root para os Items: o item precisa saber a variante para se vestir. */
export const VARIANTE_TOGGLE_GROUP: InjectionKey<
    Readonly<Ref<VarianteToggleGroup>>
> = Symbol('variante-toggle-group');
