import type { Ata } from '../tipos/ata'
import { contarPresentes, duracaoDaAta, tituloExibicao } from './ata'
import { formatarData, formatarDuracao } from './formato'
import { normalizar } from './consulta'
import { ROTULOS_RESULTADO, ROTULOS_STATUS, ROTULOS_TIPO } from './rotulos'

function secao(titulo: string, linhas: string[]): string[] {
  if (linhas.length === 0) return []
  return ['', `## ${titulo}`, '', ...linhas]
}

function ou(valor: string, alternativa: string): string {
  return valor.trim() || alternativa
}

export function paraMarkdown(ata: Ata): string {
  const duracao = duracaoDaAta(ata)
  const presentes = contarPresentes(ata)
  const ausentes = ata.participantes.length - presentes

  const horario = [ata.horaInicio, ata.horaFim].filter(Boolean).join(' às ')

  const cabecalho = [
    `# ${tituloExibicao(ata)}`,
    '',
    `- **Tipo:** ${ROTULOS_TIPO[ata.tipo]}`,
    `- **Situação:** ${ROTULOS_STATUS[ata.status]}`,
    `- **Data:** ${ata.data ? formatarData(ata.data) : 'não informada'}`,
    ...(horario ? [`- **Horário:** ${horario}`] : []),
    ...(duracao !== null && duracao > 0
      ? [`- **Duração:** ${formatarDuracao(duracao)}`]
      : []),
    `- **Local:** ${ou(ata.local, 'não informado')}`,
  ]

  const participantes = secao('Participantes', [
    ...ata.participantes.map((participante) => {
      const nome = ou(participante.nome, 'Participante sem nome')
      const cargo = participante.cargo.trim() ? ` — ${participante.cargo.trim()}` : ''
      const marca = participante.presente ? 'x' : ' '
      return `- [${marca}] ${nome}${cargo}`
    }),
    ...(ata.participantes.length > 0
      ? ['', `_${presentes} presente(s) e ${ausentes} ausente(s)._`]
      : []),
  ])

  const pauta = secao(
    'Pauta',
    ata.pauta.flatMap((item, indice) => {
      const linha = `${indice + 1}. ${ou(item.titulo, 'Item sem título')}`
      const descricao = item.descricao.trim()
      return descricao ? [linha, `   ${descricao}`] : [linha]
    }),
  )

  const deliberacoes = secao(
    'Deliberações',
    ata.deliberacoes.flatMap((item) => {
      const linha = `- **${ROTULOS_RESULTADO[item.resultado]}:** ${ou(
        item.descricao,
        'sem descrição',
      )}`
      const votos = item.votosFavor + item.votosContra + item.abstencoes
      return votos > 0
        ? [
            linha,
            `  _${item.votosFavor} a favor, ${item.votosContra} contra, ${item.abstencoes} abstenção(ões)._`,
          ]
        : [linha]
    }),
  )

  const encaminhamentos = secao(
    'Encaminhamentos',
    ata.encaminhamentos.map((item) => {
      const marca = item.concluido ? 'x' : ' '
      const responsavel = item.responsavel.trim()
        ? ` — responsável: ${item.responsavel.trim()}`
        : ''
      const prazo = item.prazo ? ` — prazo: ${formatarData(item.prazo)}` : ''
      return `- [${marca}] ${ou(item.descricao, 'sem descrição')}${responsavel}${prazo}`
    }),
  )

  const observacoes = ata.observacoes.trim()
    ? secao('Observações', [ata.observacoes.trim()])
    : []

  return [
    ...cabecalho,
    ...participantes,
    ...pauta,
    ...deliberacoes,
    ...encaminhamentos,
    ...observacoes,
    '',
  ].join('\n')
}

/** Nome de arquivo estável a partir da data e do título da ata. */
export function nomeDoArquivo(ata: Ata): string {
  const apelido =
    normalizar(tituloExibicao(ata))
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'ata'
  const data = ata.data || 'sem-data'
  return `${data}-${apelido}.md`
}
