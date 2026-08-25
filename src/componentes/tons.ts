import type { ResultadoDeliberacao, StatusAta } from '../tipos/ata'
import type { TomEtiqueta } from './ui/Etiqueta'

export const TOM_POR_STATUS: Record<StatusAta, TomEtiqueta> = {
  rascunho: 'neutra',
  em_revisao: 'atencao',
  finalizada: 'sucesso',
}

export const TOM_POR_RESULTADO: Record<ResultadoDeliberacao, TomEtiqueta> = {
  aprovada: 'sucesso',
  reprovada: 'perigo',
  adiada: 'atencao',
}
