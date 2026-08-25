import type { Resumo } from '../dominio/estatisticas'
import { pluralizar } from '../dominio/formato'

interface Props {
  resumo: Resumo
}

export function PainelResumo({ resumo }: Props) {
  const atrasados = resumo.encaminhamentosAtrasados

  return (
    <section className="resumo" aria-label="Indicadores gerais">
      <article className="resumo__cartao">
        <p className="resumo__rotulo">Atas registradas</p>
        <p className="resumo__valor">{resumo.total}</p>
        <p className="resumo__nota">
          {pluralizar(resumo.porStatus.finalizada, 'finalizada', 'finalizadas')}
        </p>
      </article>

      <article className="resumo__cartao">
        <p className="resumo__rotulo">Em elaboração</p>
        <p className="resumo__valor">{resumo.porStatus.rascunho}</p>
        <p className="resumo__nota">
          {pluralizar(resumo.porStatus.em_revisao, 'aguarda revisão', 'aguardam revisão')}
        </p>
      </article>

      <article className={atrasados > 0 ? 'resumo__cartao resumo__cartao--alerta' : 'resumo__cartao'}>
        <p className="resumo__rotulo">Encaminhamentos</p>
        <p className="resumo__valor">{resumo.encaminhamentosPendentes}</p>
        <p className="resumo__nota">
          {atrasados > 0
            ? `${pluralizar(atrasados, 'com prazo vencido', 'com prazo vencido')}`
            : 'nenhum prazo vencido'}
        </p>
      </article>

      <article className="resumo__cartao">
        <p className="resumo__rotulo">Participantes</p>
        <p className="resumo__valor">{resumo.participantesDistintos}</p>
        <p className="resumo__nota">pessoas distintas citadas</p>
      </article>
    </section>
  )
}
