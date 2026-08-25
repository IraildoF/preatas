import type { Ata, StatusAta } from '../tipos/ata'
import { ROTULOS_TIPO } from './rotulos'

export type Ordenacao = 'data_desc' | 'data_asc' | 'titulo' | 'atualizacao'

export type FiltroStatus = StatusAta | 'todos'

export interface Consulta {
  termo: string
  status: FiltroStatus
  ordenacao: Ordenacao
}

export const CONSULTA_INICIAL: Consulta = {
  termo: '',
  status: 'todos',
  ordenacao: 'data_desc',
}

export const ROTULOS_ORDENACAO: Record<Ordenacao, string> = {
  data_desc: 'Data (mais recente)',
  data_asc: 'Data (mais antiga)',
  titulo: 'Título (A–Z)',
  atualizacao: 'Última edição',
}

/**
 * Remove acentuação para que "reuniao" também encontre "reunião". A forma NFKD
 * também converte caracteres de compatibilidade comuns em atas, como o
 * indicador ordinal de "1ª sessão".
 */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function textoPesquisavel(ata: Ata): string {
  return normalizar(
    [
      ata.titulo,
      ata.local,
      ata.observacoes,
      ROTULOS_TIPO[ata.tipo],
      ...ata.participantes.map((p) => `${p.nome} ${p.cargo}`),
      ...ata.pauta.map((item) => `${item.titulo} ${item.descricao}`),
      ...ata.deliberacoes.map((item) => item.descricao),
      ...ata.encaminhamentos.map((item) => `${item.descricao} ${item.responsavel}`),
    ].join(' '),
  )
}

export function filtrarAtas(atas: Ata[], consulta: Consulta): Ata[] {
  const termo = normalizar(consulta.termo)
  const termos = termo ? termo.split(/\s+/) : []

  const filtradas = atas.filter((ata) => {
    if (consulta.status !== 'todos' && ata.status !== consulta.status) return false
    if (termos.length === 0) return true
    const alvo = textoPesquisavel(ata)
    return termos.every((parte) => alvo.includes(parte))
  })

  return ordenarAtas(filtradas, consulta.ordenacao)
}

export function ordenarAtas(atas: Ata[], ordenacao: Ordenacao): Ata[] {
  const copia = [...atas]
  switch (ordenacao) {
    case 'data_asc':
      return copia.sort((a, b) => a.data.localeCompare(b.data))
    case 'titulo':
      return copia.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'))
    case 'atualizacao':
      return copia.sort((a, b) => b.atualizadaEm.localeCompare(a.atualizadaEm))
    case 'data_desc':
    default:
      return copia.sort((a, b) => b.data.localeCompare(a.data))
  }
}
