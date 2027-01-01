export function acompanhar(fs: unknown, db: unknown, caminho: string, uid: string, titular: string, presente?: () => boolean): () => void;
export function limpar(fs: unknown, db: unknown, uid: string, esquemas: Array<{
  colecao: string, titular: string, aceita: (dados: Record<string, unknown>) => boolean,
  filhos: string[], sinais: Record<string, string[]>
}>): Promise<unknown>;
