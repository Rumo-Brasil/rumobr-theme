/**
 * Apoio numérico dos campos com máscara (moeda e percentual).
 *
 * Os campos guardam a digitação como uma sequência de DÍGITOS e derivam dela
 * tanto o que aparece na tela (`1.234,56`) quanto o que viaja no payload
 * (`1234.56`). Não existe estado intermediário em `number`: assim a digitação
 * da direita para a esquerda nunca perde um zero à direita nem arrasta erro de
 * ponto flutuante.
 */

/** Descarta tudo que não for dígito. Usado na digitação e ao colar. */
export const somenteDigitos = (valor: string): string =>
    valor.replace(/\D/g, '');

/**
 * Tira os zeros à esquerda mantendo pelo menos um dígito, para `007` e `7`
 * produzirem o mesmo valor e o campo não crescer sozinho.
 */
export const normalizarDigitos = (valor: string): string => {
    const limpo = somenteDigitos(valor).replace(/^0+(?=\d)/, '');

    return limpo === '0' ? '0' : limpo;
};

/** Separa os dígitos em parte inteira e decimal, já preenchidos com zero. */
const partes = (
    digitos: string,
    casas: number,
): { inteira: string; decimal: string } => {
    const preenchido = digitos.padStart(casas + 1, '0');
    const corte = preenchido.length - casas;

    return {
        inteira: preenchido.slice(0, corte),
        decimal: preenchido.slice(corte),
    };
};

/** `123456` com 2 casas vira `1.234,56` — o que o usuário lê. */
export const formatarDigitos = (digitos: string, casas: number): string => {
    const { inteira, decimal } = partes(digitos, casas);
    const comMilhar = inteira.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return casas > 0 ? `${comMilhar},${decimal}` : comMilhar;
};

/** `123456` com 2 casas vira `1234.56` — o que o backend recebe. */
export const digitosParaDecimal = (digitos: string, casas: number): string => {
    const { inteira, decimal } = partes(digitos, casas);

    return casas > 0 ? `${inteira}.${decimal}` : inteira;
};

/**
 * Converte o valor que chegou de fora (modelo, banco, resposta) em dígitos.
 * `escala` multiplica antes de arredondar: um percentual guardado em fração
 * (`0,0118`) entra com escala 100 para virar `1,18` na tela.
 */
export const valorParaDigitos = (
    valor: string | number | null | undefined,
    casas: number,
    escala = 1,
): string => {
    if (valor === null || valor === undefined || valor === '') return '';

    const numero =
        typeof valor === 'number'
            ? valor
            : Number(String(valor).trim().replace(',', '.'));

    if (!Number.isFinite(numero)) return '';

    return normalizarDigitos(
        String(Math.round(Math.abs(numero) * escala * 10 ** casas)),
    );
};

/**
 * Digitação livre (campo com casas mínimas): parte inteira e decimal como o
 * usuário escreveu, com a vírgula como separador. `temVirgula` guarda o
 * "12," ainda sem decimais, para a vírgula não sumir no meio da digitação.
 */
export type DecimalLivre = {
    inteira: string;
    decimal: string;
    temVirgula: boolean;
};

/** Lê o que está no campo: os pontos são de milhar, a vírgula é a decimal. */
export const lerDecimalLivre = (texto: string, casas: number): DecimalLivre => {
    const limpo = texto.replace(/[^\d,]/g, '');
    const virgula = limpo.indexOf(',');
    const temVirgula = virgula !== -1;
    const inteiraBruta = temVirgula ? limpo.slice(0, virgula) : limpo;
    const decimal = temVirgula
        ? somenteDigitos(limpo.slice(virgula + 1)).slice(0, casas)
        : '';
    const inteira =
        inteiraBruta === '' && temVirgula
            ? '0'
            : inteiraBruta === ''
              ? ''
              : normalizarDigitos(inteiraBruta);

    return { inteira, decimal, temVirgula };
};

/** `{1234, 5}` vira `1.234,5` — o que o usuário lê enquanto digita. */
export const formatarDecimalLivre = ({
    inteira,
    decimal,
    temVirgula,
}: DecimalLivre): string => {
    if (inteira === '') return '';

    const comMilhar = inteira.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    return temVirgula ? `${comMilhar},${decimal}` : comMilhar;
};

/** `{1234, 5}` vira `1234.5` — o que o backend recebe. */
export const decimalLivreParaValor = ({
    inteira,
    decimal,
}: DecimalLivre): string =>
    inteira === '' ? '' : decimal === '' ? inteira : `${inteira}.${decimal}`;

/** Completa as decimais até o mínimo: `12` vira `12,00`; `0,115` fica. */
export const completarDecimalLivre = (
    valor: DecimalLivre,
    casasMinimas: number,
): DecimalLivre =>
    valor.inteira === ''
        ? valor
        : {
              ...valor,
              temVirgula: casasMinimas > 0 || valor.decimal !== '',
              decimal: valor.decimal.padEnd(casasMinimas, '0'),
          };

/**
 * Valor de fora (modelo, banco) na digitação livre: até `casas` decimais,
 * sem os zeros à direita além do mínimo — `0.1150` vira `0,115`, `4600` vira
 * `4.600,00`.
 */
export const valorParaDecimalLivre = (
    valor: string | number | null | undefined,
    casas: number,
    casasMinimas: number,
): DecimalLivre => {
    const digitos = valorParaDigitos(valor, casas);

    if (digitos === '') return { inteira: '', decimal: '', temVirgula: false };

    const preenchido = digitos.padStart(casas + 1, '0');
    const corte = preenchido.length - casas;
    let decimal = preenchido.slice(corte);

    while (decimal.length > casasMinimas && decimal.endsWith('0')) {
        decimal = decimal.slice(0, -1);
    }

    return {
        inteira: preenchido.slice(0, corte),
        decimal,
        temVirgula: decimal !== '',
    };
};

/**
 * Converte texto colado em dígitos.
 *
 * Com separador decimal (`1.234,56`, `1234.56`) o texto é lido como número.
 * Sem separador (`1234`) é lido como unidade inteira — quem cola um número
 * redondo quer `1.234,00`, não `12,34`. Três dígitos depois do último
 * separador é separador de milhar, não decimal (`1.234.567`).
 */
export const textoParaDigitos = (texto: string, casas: number): string => {
    const limpo = texto.replace(/[^\d.,]/g, '');

    if (limpo === '') return '';

    const separador = Math.max(limpo.lastIndexOf(','), limpo.lastIndexOf('.'));
    const decimais =
        separador === -1 ? '' : somenteDigitos(limpo.slice(separador + 1));

    if (separador === -1 || decimais.length === 3) {
        return normalizarDigitos(somenteDigitos(limpo) + '0'.repeat(casas));
    }

    return normalizarDigitos(
        somenteDigitos(limpo.slice(0, separador)) +
            decimais.padEnd(casas, '0').slice(0, casas),
    );
};

/**
 * Fração para percentual legível: `0.25` vira `25,00%`. O fallback não é zero
 * porque nulo aqui significa que a política não opina sobre o campo.
 */
export const formatarPercentualFracao = (
    valor: string | number | null | undefined,
    fallback = '—',
): string => {
    if (valor === null || valor === undefined || valor === '') return fallback;

    const numero = Number(valor) * 100;

    return Number.isNaN(numero)
        ? fallback
        : `${numero.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
          })}%`;
};
