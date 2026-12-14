import { createContext } from 'reka-ui';
import type { ComputedRef, Ref } from 'vue';

export type SidebarContext = {
    state: ComputedRef<'expanded' | 'collapsed'>;
    open: Ref<boolean>;
    setOpen: (value: boolean) => void;
    isMobile: Ref<boolean>;
    openMobile: Ref<boolean>;
    setOpenMobile: (value: boolean) => void;
    toggleSidebar: () => void;
};

export const SIDEBAR_COOKIE_NAME = 'sidebar_state';
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/**
 * Estado do menu (aberto/fechado) escolhido pelo usuário.
 *
 * - `memoria`: vale entre as telas sem recarregar (o layout é remontado a
 *   cada navegação), inclusive para quem desligou os cookies de interface.
 * - localStorage (`SIDEBAR_COOKIE_NAME`): é separado por origem com porta;
 *   o cookie não é — outro sistema em `localhost` com outra porta grava o
 *   mesmo `sidebar_state` e reabria o menu sozinho.
 */
export const estadoMenu: { memoria: boolean | null } = { memoria: null };

export function lerEstadoMenuSalvo(): boolean | null {
    try {
        const valor = localStorage.getItem(SIDEBAR_COOKIE_NAME);

        return valor === null ? null : valor === 'true';
    } catch {
        return null;
    }
}

export function salvarEstadoMenu(aberto: boolean): void {
    try {
        localStorage.setItem(SIDEBAR_COOKIE_NAME, String(aberto));
    } catch {
        // Armazenamento bloqueado: o cookie e a memória continuam valendo.
    }
}
export const SIDEBAR_WIDTH = '19.5rem';
export const SIDEBAR_WIDTH_MOBILE = '16rem';
export const SIDEBAR_WIDTH_ICON = '76px';
export const SIDEBAR_KEYBOARD_SHORTCUT = 'b';

export const [useSidebar, provideSidebarContext] =
    createContext<SidebarContext>('Sidebar');
