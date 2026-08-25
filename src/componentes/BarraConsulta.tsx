import type { Consulta, FiltroStatus, Ordenacao } from '../dominio/consulta'
import { ROTULOS_ORDENACAO } from '../dominio/consulta'
import { ROTULOS_STATUS, STATUS_DISPONIVEIS } from '../dominio/rotulos'
import { Icone } from './ui/Icone'

interface Props {
  consulta: Consulta
  onAlterar: (consulta: Consulta) => void
}

const FILTROS: { valor: FiltroStatus; rotulo: string }[] = [
  { valor: 'todos', rotulo: 'Todas' },
  ...STATUS_DISPONIVEIS.map((status) => ({
    valor: status as FiltroStatus,
    rotulo: ROTULOS_STATUS[status],
  })),
]

export function BarraConsulta({ consulta, onAlterar }: Props) {
  return (
    <section className="consulta">
      <div className="consulta__busca">
        <Icone nome="busca" />
        <input
          className="entrada entrada--busca"
          type="search"
          value={consulta.termo}
          placeholder="Buscar por título, participante, pauta ou local"
          aria-label="Buscar atas"
          onChange={(evento) => onAlterar({ ...consulta, termo: evento.target.value })}
        />
      </div>

      <div className="consulta__filtros" role="group" aria-label="Filtrar por situação">
        {FILTROS.map((filtro) => (
          <button
            key={filtro.valor}
            type="button"
            className="filtro"
            aria-pressed={consulta.status === filtro.valor}
            onClick={() => onAlterar({ ...consulta, status: filtro.valor })}
          >
            {filtro.rotulo}
          </button>
        ))}
      </div>

      <select
        className="entrada entrada--compacta"
        style={{ width: 'auto' }}
        value={consulta.ordenacao}
        aria-label="Ordenar atas"
        onChange={(evento) =>
          onAlterar({ ...consulta, ordenacao: evento.target.value as Ordenacao })
        }
      >
        {(Object.keys(ROTULOS_ORDENACAO) as Ordenacao[]).map((valor) => (
          <option key={valor} value={valor}>
            {ROTULOS_ORDENACAO[valor]}
          </option>
        ))}
      </select>
    </section>
  )
}
