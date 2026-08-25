export type StatusAta = 'rascunho' | 'em_revisao' | 'finalizada'

export type TipoReuniao = 'ordinaria' | 'extraordinaria' | 'comissao' | 'outra'

export type ResultadoDeliberacao = 'aprovada' | 'reprovada' | 'adiada'

export interface Participante {
  id: string
  nome: string
  cargo: string
  presente: boolean
}

export interface ItemPauta {
  id: string
  titulo: string
  descricao: string
}

export interface Deliberacao {
  id: string
  descricao: string
  resultado: ResultadoDeliberacao
  votosFavor: number
  votosContra: number
  abstencoes: number
}

export interface Encaminhamento {
  id: string
  descricao: string
  responsavel: string
  /** Data no formato `aaaa-mm-dd`; vazio quando sem prazo definido. */
  prazo: string
  concluido: boolean
}

export interface Ata {
  id: string
  titulo: string
  tipo: TipoReuniao
  status: StatusAta
  /** Data no formato `aaaa-mm-dd`. */
  data: string
  /** Hora no formato `hh:mm`. */
  horaInicio: string
  /** Hora no formato `hh:mm`. */
  horaFim: string
  local: string
  participantes: Participante[]
  pauta: ItemPauta[]
  deliberacoes: Deliberacao[]
  encaminhamentos: Encaminhamento[]
  observacoes: string
  /** Data e hora ISO 8601. */
  criadaEm: string
  /** Data e hora ISO 8601. */
  atualizadaEm: string
}
