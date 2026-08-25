import { beforeEach, describe, expect, it } from 'vitest'
import { criarAta, criarEncaminhamento, criarParticipante } from '../dominio/ata'
import {
  CHAVE_ARMAZENAMENTO,
  carregarAtas,
  normalizarAta,
  salvarAtas,
} from './repositorio'

beforeEach(() => {
  localStorage.clear()
})

describe('carregarAtas', () => {
  it('devolve nulo quando nunca houve gravação', () => {
    expect(carregarAtas()).toBeNull()
  })

  it('distingue acervo inexistente de acervo esvaziado', () => {
    salvarAtas([])
    expect(carregarAtas()).toEqual([])
  })

  it('devolve lista vazia quando o conteúdo salvo está corrompido', () => {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, '{isso não é json')
    expect(carregarAtas()).toEqual([])
  })

  it('ignora envelopes sem a lista esperada', () => {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify({ versao: 1 }))
    expect(carregarAtas()).toEqual([])
  })
})

describe('salvarAtas', () => {
  it('preserva o conteúdo em uma ida e volta completa', () => {
    const original = criarAta({
      titulo: 'Reunião de orçamento',
      local: 'Sala 2',
      participantes: [criarParticipante({ nome: 'Ana', cargo: 'Coordenação' })],
      encaminhamentos: [
        criarEncaminhamento({ descricao: 'Enviar ata', responsavel: 'Ana' }),
      ],
    })

    salvarAtas([original])
    expect(carregarAtas()).toEqual([original])
  })
})

describe('normalizarAta', () => {
  it('reconstrói uma ata a partir de dados totalmente inválidos', () => {
    const ata = normalizarAta(null)
    expect(ata.titulo).toBe('')
    expect(ata.status).toBe('rascunho')
    expect(ata.tipo).toBe('ordinaria')
    expect(ata.participantes).toEqual([])
  })

  it('substitui situações e tipos desconhecidos pelos padrões', () => {
    const ata = normalizarAta({ status: 'arquivada', tipo: 'assembleia' })
    expect(ata.status).toBe('rascunho')
    expect(ata.tipo).toBe('ordinaria')
  })

  it('descarta campos com tipo incorreto sem quebrar', () => {
    const ata = normalizarAta({
      titulo: 42,
      local: null,
      participantes: 'Ana e Bruno',
      pauta: [{ titulo: 'Item válido', descricao: undefined }],
    })
    expect(ata.titulo).toBe('')
    expect(ata.local).toBe('')
    expect(ata.participantes).toEqual([])
    expect(ata.pauta).toHaveLength(1)
    expect(ata.pauta[0].titulo).toBe('Item válido')
    expect(ata.pauta[0].descricao).toBe('')
  })

  it('força votos a inteiros não negativos', () => {
    const ata = normalizarAta({
      deliberacoes: [{ votosFavor: -3, votosContra: 2.7, abstencoes: 'muitas' }],
    })
    expect(ata.deliberacoes[0]).toMatchObject({
      votosFavor: 0,
      votosContra: 2,
      abstencoes: 0,
    })
  })

  it('mantém a presença como verdadeira por padrão e o concluído como falso', () => {
    const ata = normalizarAta({
      participantes: [{ nome: 'Ana' }],
      encaminhamentos: [{ descricao: 'Enviar ata' }],
    })
    expect(ata.participantes[0].presente).toBe(true)
    expect(ata.encaminhamentos[0].concluido).toBe(false)
  })

  it('preserva identificadores existentes e gera os ausentes', () => {
    const ata = normalizarAta({ id: 'ata-1', pauta: [{ id: 'item-1' }, {}] })
    expect(ata.id).toBe('ata-1')
    expect(ata.pauta[0].id).toBe('item-1')
    expect(ata.pauta[1].id).not.toBe('')
  })
})
