/**
 * `crypto.randomUUID` exige contexto seguro (https ou localhost), por isso o
 * gerador alternativo mantém a aplicação utilizável em acessos por IP na rede.
 */
export function novoId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}
