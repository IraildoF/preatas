import { describe, expect, it } from 'vitest'
import { criarAta, criarItemPauta, criarParticipante } from './ata'
import { CONSULTA_INICIAL, filtrarAtas, normalizar, ordenarAtas } from './consulta'

const acervo = [
  criarAta({
    titulo: 'Reunião de orçamento',
    data: '2026-03-10',
    status: 'finalizada',
    atualizadaEm: '2026-03-11T10:00:00.000Z',
    participantes: [criarParticipante({ nome: 'Ana Ribeiro', cargo: 'Coordenação' })],
    pauta: [criarItemPauta({ titulo: 'Revisão de despesas' })],
  }),
  criarAta({
    titulo: 'Comissão de ética',
    data: '2026-05-02',
    status: 'rascunho',
    atualizadaEm: '2026-05-02T08:00:00.000Z',
    participantes: [criarParticipante({ nome: 'Bruno Tavares' })],
  }),
  criarAta({
    titulo: 'Assembleia extraordinária',
    data: '2026-01-15',
    status: 'em_revisao',
    atualizadaEm: '2026-06-01T12:00:00.000Z',
  }),
]

describe('normalizar', () => {
  it('remove acentos, caixa e espaços das extremidades', () => {
    expect(normalizar('  Reunião ORDINÁRIA ')).toBe('reuniao ordinaria')
  })

  it('converte indicadores ordinais em letras simples', () => {
    expect(normalizar('1ª sessão')).toBe('1a sessao')
    expect(normalizar('2º turno')).toBe('2o turno')
  })
})

describe('filtrarAtas', () => {
  it('devolve todas as atas na consulta inicial', () => {
    expect(filtrarAtas(acervo, CONSULTA_INICIAL)).toHaveLength(3)
  })

  it('encontra atas ignorando acentuação', () => {
    const encontradas = filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'orcamento' })
    expect(encontradas.map((ata) => ata.titulo)).toEqual(['Reunião de orçamento'])
  })

  it('considera o tipo da reunião no texto pesquisável', () => {
    const encontradas = filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'ordinaria' })
    expect(encontradas).toHaveLength(3)
  })

  it('busca também em participantes e itens de pauta', () => {
    expect(filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'ribeiro' })).toHaveLength(1)
    expect(filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'despesas' })).toHaveLength(1)
  })

  it('exige que todos os termos apareçam', () => {
    expect(
      filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'comissao etica' }),
    ).toHaveLength(1)
    expect(
      filtrarAtas(acervo, { ...CONSULTA_INICIAL, termo: 'comissao orcamento' }),
    ).toHaveLength(0)
  })

  it('combina termo e situação', () => {
    expect(
      filtrarAtas(acervo, { ...CONSULTA_INICIAL, status: 'rascunho' }),
    ).toHaveLength(1)
    expect(
      filtrarAtas(acervo, { ...CONSULTA_INICIAL, status: 'rascunho', termo: 'assembleia' }),
    ).toHaveLength(0)
  })
})

describe('ordenarAtas', () => {
  it('ordena da data mais recente para a mais antiga', () => {
    expect(ordenarAtas(acervo, 'data_desc').map((ata) => ata.data)).toEqual([
      '2026-05-02',
      '2026-03-10',
      '2026-01-15',
    ])
  })

  it('ordena da data mais antiga para a mais recente', () => {
    expect(ordenarAtas(acervo, 'data_asc').map((ata) => ata.data)).toEqual([
      '2026-01-15',
      '2026-03-10',
      '2026-05-02',
    ])
  })

  it('ordena por título usando a colação do português', () => {
    expect(ordenarAtas(acervo, 'titulo').map((ata) => ata.titulo)).toEqual([
      'Assembleia extraordinária',
      'Comissão de ética',
      'Reunião de orçamento',
    ])
  })

  it('ordena pela última edição', () => {
    expect(ordenarAtas(acervo, 'atualizacao').map((ata) => ata.titulo)).toEqual([
      'Assembleia extraordinária',
      'Comissão de ética',
      'Reunião de orçamento',
    ])
  })

  it('não altera o arranjo original', () => {
    const copia = [...acervo]
    ordenarAtas(acervo, 'titulo')
    expect(acervo).toEqual(copia)
  })
})
