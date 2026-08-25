import type { Ata, StatusAta } from '../tipos/ata'
import { normalizar } from './consulta'

export interface Resumo {
  total: number
  porStatus: Record<StatusAta, number>
  encaminhamentosPendentes: number
  encaminhamentosAtrasados: number
  participantesDistintos: number
}

/**
 * Um encaminhamento é atrasado quando tem prazo definido, já venceu e ainda
 * não foi concluído. Prazos vazios ficam apenas como pendentes.
 */
export function resumir(atas: Ata[], hoje: string): Resumo {
  const porStatus: Record<StatusAta, number> = {
    rascunho: 0,
    em_revisao: 0,
    finalizada: 0,
  }
  const nomes = new Set<string>()
  let encaminhamentosPendentes = 0
  let encaminhamentosAtrasados = 0

  for (const ata of atas) {
    porStatus[ata.status] += 1

    for (const participante of ata.participantes) {
      const nome = normalizar(participante.nome)
      if (nome) nomes.add(nome)
    }

    for (const encaminhamento of ata.encaminhamentos) {
      if (encaminhamento.concluido) continue
      encaminhamentosPendentes += 1
      if (encaminhamento.prazo && encaminhamento.prazo < hoje) {
        encaminhamentosAtrasados += 1
      }
    }
  }

  return {
    total: atas.length,
    porStatus,
    encaminhamentosPendentes,
    encaminhamentosAtrasados,
    participantesDistintos: nomes.size,
  }
}
