import type { VariantProps } from 'class-variance-authority';
import { cva } from 'class-variance-authority';

export { default as Button } from './Button.vue';

export const buttonVariants = cva(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-[11px] text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default:
                    'bg-marca font-semibold text-marca-foreground hover:bg-marca-hover active:translate-y-px',
                destructive:
                    'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40',
                outline:
                    'border border-input bg-card hover:bg-muted active:translate-y-px dark:bg-input/30 dark:hover:bg-input/50',
                secondary:
                    'border border-input bg-card text-secondary-foreground hover:bg-muted active:translate-y-px',
                // Grafite com ícone laranja (ação de destaque secundária).
                escuro: 'bg-destaque font-medium text-destaque-texto hover:bg-destaque/90 active:translate-y-px [&_svg]:text-marca',
                ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
                link: 'text-primary underline-offset-4 hover:underline',
                // Botão cinza da marca (ações de linha/registro). Desabilitado mantém
                // o ponteiro para o `title` com o motivo aparecer.
                cinza: 'rounded-[4px] bg-marca-cinza font-semibold text-marca-foreground hover:bg-marca disabled:pointer-events-auto disabled:cursor-not-allowed disabled:hover:bg-marca-cinza',
            },
            size: {
                default: 'h-[38px] px-4 py-2 has-[>svg]:px-3',
                sm: 'h-8 gap-1.5 rounded-[9px] px-3 text-[12.5px] has-[>svg]:px-2.5',
                lg: 'h-10 rounded-[11px] px-6 has-[>svg]:px-4',
                icon: 'size-[38px]',
                'icon-xs': 'size-7',
                'icon-sm': 'size-8',
                'icon-lg': 'size-10',
                compacto: 'h-auto gap-1.5 px-3 py-1.5 text-[13px]',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
);
export type ButtonVariants = VariantProps<typeof buttonVariants>;
