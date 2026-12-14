/**
 * Classe visual única do campo de entrada.
 *
 * O `Input.vue` e os campos com máscara (`InputMoeda`, `InputPercentual`,
 * `InputData`) precisam da mesma aparência, mas os mascarados não podem usar
 * `v-model` — eles reescrevem o que foi digitado. Guardar a classe aqui evita
 * a alternativa: copiar a mesma linha de utilitários em quatro arquivos e
 * deixá-los divergir no primeiro ajuste de altura ou de foco.
 */
export const classesInput =
    'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground border-input h-[38px] w-full min-w-0 rounded-lg border bg-card px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive';
