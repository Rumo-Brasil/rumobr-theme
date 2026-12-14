import type { InjectionKey, Ref } from 'vue';

export interface ContextoCommand {
    busca: Ref<string>;
    visiveis: Ref<Set<string>>;
}

export const chaveContextoCommand: InjectionKey<ContextoCommand> =
    Symbol('contexto-command');

// Comparação sem acento e sem diferença de caixa: "aliquota" acha "Alíquota".
export function normalizarBusca(texto: string): string {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}
