import type { ResultadoDeliberacao, StatusAta, TipoReuniao } from '../tipos/ata'

export const ROTULOS_STATUS: Record<StatusAta, string> = {
  rascunho: 'Rascunho',
  em_revisao: 'Em revisão',
  finalizada: 'Finalizada',
}

export const ROTULOS_TIPO: Record<TipoReuniao, string> = {
  ordinaria: 'Reunião ordinária',
  extraordinaria: 'Reunião extraordinária',
  comissao: 'Comissão',
  outra: 'Outra',
}

export const ROTULOS_RESULTADO: Record<ResultadoDeliberacao, string> = {
  aprovada: 'Aprovada',
  reprovada: 'Reprovada',
  adiada: 'Adiada',
}

export const STATUS_DISPONIVEIS = Object.keys(ROTULOS_STATUS) as StatusAta[]

export const TIPOS_DISPONIVEIS = Object.keys(ROTULOS_TIPO) as TipoReuniao[]

export const RESULTADOS_DISPONIVEIS = Object.keys(
  ROTULOS_RESULTADO,
) as ResultadoDeliberacao[]
