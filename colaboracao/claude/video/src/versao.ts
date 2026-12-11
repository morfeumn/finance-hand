// Versão do vídeo: 'deficit' (original) ou 'positivo' (saldo positivo, sem foco em déficit).
export const V = { pos: false };
export const T = (p: string) => (V.pos ? 'telas-pos/' : 'telas/') + p;
export const CLIPES = () => (V.pos ? 'clipes-pos' : 'clipes');
