import { describe, expect, it } from 'vitest'
import { criarAta, criarEncaminhamento, criarParticipante } from './ata'
import { resumir } from './estatisticas'

const HOJE = '2026-08-25'

describe('resumir', () => {
  it('devolve zeros para um acervo vazio', () => {
    expect(resumir([], HOJE)).toEqual({
      total: 0,
      porStatus: { rascunho: 0, em_revisao: 0, finalizada: 0 },
      encaminhamentosPendentes: 0,
      encaminhamentosAtrasados: 0,
      participantesDistintos: 0,
    })
  })

  it('agrupa as atas por situação', () => {
    const resumo = resumir(
      [
        criarAta({ status: 'rascunho' }),
        criarAta({ status: 'rascunho' }),
        criarAta({ status: 'finalizada' }),
      ],
      HOJE,
    )
    expect(resumo.total).toBe(3)
    expect(resumo.porStatus).toEqual({ rascunho: 2, em_revisao: 0, finalizada: 1 })
  })

  it('conta apenas encaminhamentos em aberto e destaca prazos vencidos', () => {
    const resumo = resumir(
      [
        criarAta({
          encaminhamentos: [
            criarEncaminhamento({ prazo: '2026-08-20', concluido: false }),
            criarEncaminhamento({ prazo: '2026-08-30', concluido: false }),
            criarEncaminhamento({ prazo: '', concluido: false }),
            criarEncaminhamento({ prazo: '2026-01-01', concluido: true }),
          ],
        }),
      ],
      HOJE,
    )
    expect(resumo.encaminhamentosPendentes).toBe(3)
    expect(resumo.encaminhamentosAtrasados).toBe(1)
  })

  it('não considera vencido um prazo que termina hoje', () => {
    const resumo = resumir(
      [criarAta({ encaminhamentos: [criarEncaminhamento({ prazo: HOJE })] })],
      HOJE,
    )
    expect(resumo.encaminhamentosAtrasados).toBe(0)
  })

  it('conta participantes distintos ignorando acentos, caixa e nomes vazios', () => {
    const resumo = resumir(
      [
        criarAta({
          participantes: [
            criarParticipante({ nome: 'Ana Ribeiro' }),
            criarParticipante({ nome: '' }),
          ],
        }),
        criarAta({
          participantes: [
            criarParticipante({ nome: 'ana ribeiro' }),
            criarParticipante({ nome: 'Bruno Tavares' }),
          ],
        }),
      ],
      HOJE,
    )
    expect(resumo.participantesDistintos).toBe(2)
  })
})
