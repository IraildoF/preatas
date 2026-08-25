import type { Ata } from '../tipos/ata'
import {
  criarAta,
  criarDeliberacao,
  criarEncaminhamento,
  criarItemPauta,
  criarParticipante,
} from './ata'
import { dataDeHoje } from './formato'

function deslocarDias(dias: number): string {
  const data = new Date()
  data.setDate(data.getDate() + dias)
  return dataDeHoje(data)
}

/** Ata de demonstração usada apenas no primeiro acesso, quando não há dados salvos. */
export function atasDeExemplo(): Ata[] {
  return [
    criarAta({
      titulo: 'Reunião de planejamento do trimestre',
      tipo: 'ordinaria',
      status: 'em_revisao',
      data: deslocarDias(-2),
      horaInicio: '14:00',
      horaFim: '15:30',
      local: 'Sala de reuniões 2 — sede',
      participantes: [
        criarParticipante({ nome: 'Ana Ribeiro', cargo: 'Coordenação', presente: true }),
        criarParticipante({ nome: 'Bruno Tavares', cargo: 'Financeiro', presente: true }),
        criarParticipante({ nome: 'Carla Menezes', cargo: 'Operações', presente: false }),
      ],
      pauta: [
        criarItemPauta({
          titulo: 'Aprovação da ata anterior',
          descricao: 'Leitura e aprovação da ata da reunião anterior.',
        }),
        criarItemPauta({
          titulo: 'Prioridades do trimestre',
          descricao: 'Definição das três frentes de trabalho prioritárias.',
        }),
      ],
      deliberacoes: [
        criarDeliberacao({
          descricao: 'Aprovar a ata da reunião anterior sem ressalvas.',
          resultado: 'aprovada',
          votosFavor: 2,
          votosContra: 0,
          abstencoes: 0,
        }),
      ],
      encaminhamentos: [
        criarEncaminhamento({
          descricao: 'Consolidar o cronograma das frentes prioritárias.',
          responsavel: 'Ana Ribeiro',
          prazo: deslocarDias(5),
        }),
        criarEncaminhamento({
          descricao: 'Enviar a ata revisada para assinatura.',
          responsavel: 'Bruno Tavares',
          prazo: deslocarDias(-1),
        }),
      ],
      observacoes:
        'Carla Menezes justificou a ausência e enviará suas considerações por escrito.',
    }),
  ]
}
