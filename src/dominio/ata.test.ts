import { describe, expect, it } from 'vitest'
import type { Ata } from '../tipos/ata'
import {
  contarPresentes,
  criarAta,
  criarEncaminhamento,
  criarItemPauta,
  criarParticipante,
  duracaoDaAta,
  estaPronta,
  progressoEncaminhamentos,
  tituloExibicao,
  validarAta,
} from './ata'

function ataCompleta(mudancas: Partial<Ata> = {}): Ata {
  return criarAta({
    titulo: 'Reunião ordinária de agosto',
    data: '2026-08-25',
    horaInicio: '14:00',
    horaFim: '15:30',
    local: 'Sala 2',
    participantes: [criarParticipante({ nome: 'Ana', presente: true })],
    pauta: [criarItemPauta({ titulo: 'Aprovação da ata anterior' })],
    ...mudancas,
  })
}

describe('criarAta', () => {
  it('gera identificadores distintos', () => {
    expect(criarAta().id).not.toBe(criarAta().id)
  })

  it('começa como rascunho ordinário sem itens', () => {
    const ata = criarAta()
    expect(ata.status).toBe('rascunho')
    expect(ata.tipo).toBe('ordinaria')
    expect(ata.participantes).toEqual([])
    expect(ata.pauta).toEqual([])
  })

  it('aceita valores parciais sem perder os padrões', () => {
    const ata = criarAta({ titulo: 'Comissão de ética', status: 'finalizada' })
    expect(ata.titulo).toBe('Comissão de ética')
    expect(ata.status).toBe('finalizada')
    expect(ata.tipo).toBe('ordinaria')
  })
})

describe('contarPresentes', () => {
  it('ignora participantes marcados como ausentes', () => {
    const ata = criarAta({
      participantes: [
        criarParticipante({ nome: 'Ana', presente: true }),
        criarParticipante({ nome: 'Bruno', presente: false }),
        criarParticipante({ nome: 'Carla', presente: true }),
      ],
    })
    expect(contarPresentes(ata)).toBe(2)
  })
})

describe('duracaoDaAta', () => {
  it('devolve nulo quando falta um dos horários', () => {
    expect(duracaoDaAta(criarAta({ horaInicio: '14:00' }))).toBeNull()
  })

  it('calcula a duração quando os dois horários existem', () => {
    expect(duracaoDaAta(criarAta({ horaInicio: '09:00', horaFim: '10:15' }))).toBe(75)
  })
})

describe('progressoEncaminhamentos', () => {
  it('reporta zero por cento quando não há encaminhamentos', () => {
    expect(progressoEncaminhamentos(criarAta())).toEqual({
      concluidos: 0,
      total: 0,
      percentual: 0,
    })
  })

  it('arredonda o percentual de conclusão', () => {
    const ata = criarAta({
      encaminhamentos: [
        criarEncaminhamento({ concluido: true }),
        criarEncaminhamento({ concluido: false }),
        criarEncaminhamento({ concluido: false }),
      ],
    })
    expect(progressoEncaminhamentos(ata)).toEqual({
      concluidos: 1,
      total: 3,
      percentual: 33,
    })
  })
})

describe('validarAta', () => {
  it('aponta todos os campos essenciais de uma ata vazia', () => {
    const pendencias = validarAta(criarAta())
    expect(pendencias).toContain('Informe o título da reunião.')
    expect(pendencias).toContain('Informe o local da reunião.')
    expect(pendencias).toContain('Registre ao menos um participante presente.')
    expect(pendencias).toContain('Adicione ao menos um item de pauta.')
  })

  it('não aponta pendências em uma ata completa', () => {
    expect(validarAta(ataCompleta())).toEqual([])
    expect(estaPronta(ataCompleta())).toBe(true)
  })

  it('exige participante presente, não apenas listado', () => {
    const ata = ataCompleta({
      participantes: [criarParticipante({ nome: 'Ana', presente: false })],
    })
    expect(validarAta(ata)).toContain('Registre ao menos um participante presente.')
  })

  it('recusa encerramento igual à abertura', () => {
    const ata = ataCompleta({ horaInicio: '14:00', horaFim: '14:00' })
    expect(validarAta(ata)).toContain(
      'O horário de encerramento deve ser posterior ao de abertura.',
    )
  })

  it('cobra responsável quando o encaminhamento tem descrição', () => {
    const ata = ataCompleta({
      encaminhamentos: [criarEncaminhamento({ descricao: 'Enviar relatório' })],
    })
    expect(validarAta(ata)).toContain('Há encaminhamento sem responsável definido.')
  })

  it('ignora encaminhamentos totalmente em branco', () => {
    const ata = ataCompleta({ encaminhamentos: [criarEncaminhamento()] })
    expect(validarAta(ata)).toEqual([])
  })
})

describe('tituloExibicao', () => {
  it('usa um rótulo genérico para títulos em branco', () => {
    expect(tituloExibicao(criarAta({ titulo: '   ' }))).toBe('Ata sem título')
  })

  it('remove espaços das extremidades', () => {
    expect(tituloExibicao(criarAta({ titulo: '  Comissão  ' }))).toBe('Comissão')
  })
})
