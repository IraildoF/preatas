import type {
  Ata,
  Deliberacao,
  Encaminhamento,
  ItemPauta,
  Participante,
  ResultadoDeliberacao,
  StatusAta,
  TipoReuniao,
} from '../tipos/ata'
import {
  criarAta,
  criarDeliberacao,
  criarEncaminhamento,
  criarItemPauta,
  criarParticipante,
} from '../dominio/ata'
import {
  RESULTADOS_DISPONIVEIS,
  STATUS_DISPONIVEIS,
  TIPOS_DISPONIVEIS,
} from '../dominio/rotulos'

export const CHAVE_ARMAZENAMENTO = 'preatas:atas:v1'

interface Envelope {
  versao: 1
  atas: unknown
}

function objeto(valor: unknown): Record<string, unknown> {
  return valor !== null && typeof valor === 'object' ? (valor as Record<string, unknown>) : {}
}

function texto(valor: unknown, alternativa = ''): string {
  return typeof valor === 'string' ? valor : alternativa
}

function inteiroNaoNegativo(valor: unknown): number {
  const numero = typeof valor === 'number' ? valor : Number(valor)
  if (!Number.isFinite(numero) || numero < 0) return 0
  return Math.floor(numero)
}

function booleano(valor: unknown, alternativa: boolean): boolean {
  return typeof valor === 'boolean' ? valor : alternativa
}

function umDe<T extends string>(valor: unknown, permitidos: T[], alternativa: T): T {
  return permitidos.includes(valor as T) ? (valor as T) : alternativa
}

function lista(valor: unknown): unknown[] {
  return Array.isArray(valor) ? valor : []
}

function normalizarParticipante(bruto: unknown): Participante {
  const dados = objeto(bruto)
  return criarParticipante({
    ...(typeof dados.id === 'string' ? { id: dados.id } : {}),
    nome: texto(dados.nome),
    cargo: texto(dados.cargo),
    presente: booleano(dados.presente, true),
  })
}

function normalizarItemPauta(bruto: unknown): ItemPauta {
  const dados = objeto(bruto)
  return criarItemPauta({
    ...(typeof dados.id === 'string' ? { id: dados.id } : {}),
    titulo: texto(dados.titulo),
    descricao: texto(dados.descricao),
  })
}

function normalizarDeliberacao(bruto: unknown): Deliberacao {
  const dados = objeto(bruto)
  return criarDeliberacao({
    ...(typeof dados.id === 'string' ? { id: dados.id } : {}),
    descricao: texto(dados.descricao),
    resultado: umDe<ResultadoDeliberacao>(
      dados.resultado,
      RESULTADOS_DISPONIVEIS,
      'aprovada',
    ),
    votosFavor: inteiroNaoNegativo(dados.votosFavor),
    votosContra: inteiroNaoNegativo(dados.votosContra),
    abstencoes: inteiroNaoNegativo(dados.abstencoes),
  })
}

function normalizarEncaminhamento(bruto: unknown): Encaminhamento {
  const dados = objeto(bruto)
  return criarEncaminhamento({
    ...(typeof dados.id === 'string' ? { id: dados.id } : {}),
    descricao: texto(dados.descricao),
    responsavel: texto(dados.responsavel),
    prazo: texto(dados.prazo),
    concluido: booleano(dados.concluido, false),
  })
}

/**
 * Reconstrói uma ata a partir de dados arbitrários. O conteúdo salvo pode ter
 * sido gravado por uma versão anterior ou editado à mão, então cada campo é
 * validado individualmente em vez de confiar no JSON.
 */
export function normalizarAta(bruto: unknown): Ata {
  const dados = objeto(bruto)
  const base = criarAta()
  return criarAta({
    id: texto(dados.id, base.id),
    titulo: texto(dados.titulo),
    tipo: umDe<TipoReuniao>(dados.tipo, TIPOS_DISPONIVEIS, 'ordinaria'),
    status: umDe<StatusAta>(dados.status, STATUS_DISPONIVEIS, 'rascunho'),
    data: texto(dados.data, base.data),
    horaInicio: texto(dados.horaInicio),
    horaFim: texto(dados.horaFim),
    local: texto(dados.local),
    participantes: lista(dados.participantes).map(normalizarParticipante),
    pauta: lista(dados.pauta).map(normalizarItemPauta),
    deliberacoes: lista(dados.deliberacoes).map(normalizarDeliberacao),
    encaminhamentos: lista(dados.encaminhamentos).map(normalizarEncaminhamento),
    observacoes: texto(dados.observacoes),
    criadaEm: texto(dados.criadaEm, base.criadaEm),
    atualizadaEm: texto(dados.atualizadaEm, base.atualizadaEm),
  })
}

function armazenamentoDisponivel(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    // Navegadores bloqueiam o acesso quando cookies de terceiros estão desativados.
    return null
  }
}

export function carregarAtas(): Ata[] | null {
  const deposito = armazenamentoDisponivel()
  if (!deposito) return null

  const cru = deposito.getItem(CHAVE_ARMAZENAMENTO)
  if (cru === null) return null

  try {
    const envelope = JSON.parse(cru) as Partial<Envelope>
    return lista(envelope?.atas).map(normalizarAta)
  } catch {
    return []
  }
}

export function salvarAtas(atas: Ata[]): void {
  const deposito = armazenamentoDisponivel()
  if (!deposito) return

  const envelope: Envelope = { versao: 1, atas }
  try {
    deposito.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(envelope))
  } catch {
    // Cota excedida ou modo privado: a sessão continua funcionando em memória.
  }
}
