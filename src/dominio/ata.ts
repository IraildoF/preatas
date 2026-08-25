import type {
  Ata,
  Deliberacao,
  Encaminhamento,
  ItemPauta,
  Participante,
} from '../tipos/ata'
import { calcularDuracao, dataDeHoje } from './formato'
import { novoId } from './identificador'

export function criarParticipante(valores: Partial<Participante> = {}): Participante {
  return {
    id: novoId(),
    nome: '',
    cargo: '',
    presente: true,
    ...valores,
  }
}

export function criarItemPauta(valores: Partial<ItemPauta> = {}): ItemPauta {
  return {
    id: novoId(),
    titulo: '',
    descricao: '',
    ...valores,
  }
}

export function criarDeliberacao(valores: Partial<Deliberacao> = {}): Deliberacao {
  return {
    id: novoId(),
    descricao: '',
    resultado: 'aprovada',
    votosFavor: 0,
    votosContra: 0,
    abstencoes: 0,
    ...valores,
  }
}

export function criarEncaminhamento(
  valores: Partial<Encaminhamento> = {},
): Encaminhamento {
  return {
    id: novoId(),
    descricao: '',
    responsavel: '',
    prazo: '',
    concluido: false,
    ...valores,
  }
}

export function criarAta(valores: Partial<Ata> = {}): Ata {
  const agora = new Date().toISOString()
  return {
    id: novoId(),
    titulo: '',
    tipo: 'ordinaria',
    status: 'rascunho',
    data: dataDeHoje(),
    horaInicio: '',
    horaFim: '',
    local: '',
    participantes: [],
    pauta: [],
    deliberacoes: [],
    encaminhamentos: [],
    observacoes: '',
    criadaEm: agora,
    atualizadaEm: agora,
    ...valores,
  }
}

export function contarPresentes(ata: Ata): number {
  return ata.participantes.filter((participante) => participante.presente).length
}

export function duracaoDaAta(ata: Ata): number | null {
  if (!ata.horaInicio || !ata.horaFim) return null
  return calcularDuracao(ata.horaInicio, ata.horaFim)
}

export interface ProgressoEncaminhamentos {
  concluidos: number
  total: number
  percentual: number
}

export function progressoEncaminhamentos(ata: Ata): ProgressoEncaminhamentos {
  const total = ata.encaminhamentos.length
  const concluidos = ata.encaminhamentos.filter((item) => item.concluido).length
  return {
    concluidos,
    total,
    percentual: total === 0 ? 0 : Math.round((concluidos / total) * 100),
  }
}

/**
 * Pendências que impedem considerar a ata finalizada. Não bloqueiam o salvamento
 * de um rascunho: a ideia é justamente registrar a reunião enquanto ela ocorre.
 */
export function validarAta(ata: Ata): string[] {
  const pendencias: string[] = []

  if (!ata.titulo.trim()) pendencias.push('Informe o título da reunião.')
  if (!ata.data) pendencias.push('Informe a data da reunião.')
  if (!ata.local.trim()) pendencias.push('Informe o local da reunião.')
  if (contarPresentes(ata) === 0) {
    pendencias.push('Registre ao menos um participante presente.')
  }
  if (ata.pauta.length === 0) pendencias.push('Adicione ao menos um item de pauta.')

  const duracao = duracaoDaAta(ata)
  if (duracao !== null && duracao === 0) {
    pendencias.push('O horário de encerramento deve ser posterior ao de abertura.')
  }

  const pautaSemTitulo = ata.pauta.some((item) => !item.titulo.trim())
  if (pautaSemTitulo) pendencias.push('Há item de pauta sem título.')

  const deliberacaoSemTexto = ata.deliberacoes.some((item) => !item.descricao.trim())
  if (deliberacaoSemTexto) pendencias.push('Há deliberação sem descrição.')

  const encaminhamentoSemResponsavel = ata.encaminhamentos.some(
    (item) => item.descricao.trim() && !item.responsavel.trim(),
  )
  if (encaminhamentoSemResponsavel) {
    pendencias.push('Há encaminhamento sem responsável definido.')
  }

  return pendencias
}

export function estaPronta(ata: Ata): boolean {
  return validarAta(ata).length === 0
}

/** Título de exibição para atas ainda sem título preenchido. */
export function tituloExibicao(ata: Ata): string {
  return ata.titulo.trim() || 'Ata sem título'
}
