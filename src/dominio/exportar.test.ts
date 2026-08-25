import { describe, expect, it } from 'vitest'
import {
  criarAta,
  criarDeliberacao,
  criarEncaminhamento,
  criarItemPauta,
  criarParticipante,
} from './ata'
import { nomeDoArquivo, paraMarkdown } from './exportar'

const ata = criarAta({
  titulo: 'Reunião ordinária de agosto',
  data: '2026-08-25',
  horaInicio: '14:00',
  horaFim: '15:30',
  local: 'Sala 2',
  participantes: [
    criarParticipante({ nome: 'Ana Ribeiro', cargo: 'Coordenação', presente: true }),
    criarParticipante({ nome: 'Bruno Tavares', presente: false }),
  ],
  pauta: [
    criarItemPauta({ titulo: 'Aprovação da ata anterior', descricao: 'Leitura integral.' }),
    criarItemPauta({ titulo: 'Prioridades' }),
  ],
  deliberacoes: [
    criarDeliberacao({
      descricao: 'Aprovar a ata anterior',
      resultado: 'aprovada',
      votosFavor: 4,
      votosContra: 1,
      abstencoes: 0,
    }),
  ],
  encaminhamentos: [
    criarEncaminhamento({
      descricao: 'Enviar relatório',
      responsavel: 'Ana Ribeiro',
      prazo: '2026-09-01',
    }),
    criarEncaminhamento({ descricao: 'Publicar convocação', concluido: true }),
  ],
  observacoes: 'Bruno justificou a ausência.',
})

describe('paraMarkdown', () => {
  const markdown = paraMarkdown(ata)

  it('começa pelo título como cabeçalho de nível 1', () => {
    expect(markdown.startsWith('# Reunião ordinária de agosto\n')).toBe(true)
  })

  it('apresenta data, horário e duração no formato brasileiro', () => {
    expect(markdown).toContain('- **Data:** 25/08/2026')
    expect(markdown).toContain('- **Horário:** 14:00 às 15:30')
    expect(markdown).toContain('- **Duração:** 1h 30min')
  })

  it('marca presenças e ausências com caixas de seleção', () => {
    expect(markdown).toContain('- [x] Ana Ribeiro — Coordenação')
    expect(markdown).toContain('- [ ] Bruno Tavares')
    expect(markdown).toContain('_1 presente(s) e 1 ausente(s)._')
  })

  it('numera a pauta e indenta a descrição', () => {
    expect(markdown).toContain('1. Aprovação da ata anterior')
    expect(markdown).toContain('   Leitura integral.')
    expect(markdown).toContain('2. Prioridades')
  })

  it('registra o resultado e a votação das deliberações', () => {
    expect(markdown).toContain('- **Aprovada:** Aprovar a ata anterior')
    expect(markdown).toContain('4 a favor, 1 contra, 0 abstenção(ões)')
  })

  it('lista encaminhamentos com responsável e prazo', () => {
    expect(markdown).toContain('- [ ] Enviar relatório — responsável: Ana Ribeiro — prazo: 01/09/2026')
    expect(markdown).toContain('- [x] Publicar convocação')
  })

  it('inclui as observações quando preenchidas', () => {
    expect(markdown).toContain('## Observações')
    expect(markdown).toContain('Bruno justificou a ausência.')
  })

  it('omite seções vazias', () => {
    const enxuta = paraMarkdown(criarAta({ titulo: 'Ata simples', data: '2026-08-25' }))
    expect(enxuta).not.toContain('## Participantes')
    expect(enxuta).not.toContain('## Pauta')
    expect(enxuta).not.toContain('## Observações')
  })

  it('indica campos ausentes em vez de deixar espaços vazios', () => {
    const enxuta = paraMarkdown(criarAta({ data: '' }))
    expect(enxuta).toContain('# Ata sem título')
    expect(enxuta).toContain('- **Data:** não informada')
    expect(enxuta).toContain('- **Local:** não informado')
  })
})

describe('nomeDoArquivo', () => {
  it('usa a data e um apelido do título', () => {
    expect(nomeDoArquivo(ata)).toBe('2026-08-25-reuniao-ordinaria-de-agosto.md')
  })

  it('recorre a valores neutros quando faltam dados', () => {
    expect(nomeDoArquivo(criarAta({ titulo: '', data: '' }))).toBe(
      'sem-data-ata-sem-titulo.md',
    )
  })

  it('colapsa pontuação em hífens simples', () => {
    expect(nomeDoArquivo(criarAta({ titulo: 'Ata — 1ª/2026!', data: '2026-02-01' }))).toBe(
      '2026-02-01-ata-1a-2026.md',
    )
  })
})
