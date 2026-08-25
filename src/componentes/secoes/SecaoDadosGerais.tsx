import type { Ata, StatusAta, TipoReuniao } from '../../tipos/ata'
import { duracaoDaAta } from '../../dominio/ata'
import { formatarDuracao } from '../../dominio/formato'
import {
  ROTULOS_STATUS,
  ROTULOS_TIPO,
  STATUS_DISPONIVEIS,
  TIPOS_DISPONIVEIS,
} from '../../dominio/rotulos'
import { Campo } from '../ui/Campo'
import { Secao } from '../ui/Secao'

interface Props {
  ata: Ata
  onAlterar: (mudancas: Partial<Ata>) => void
}

export function SecaoDadosGerais({ ata, onAlterar }: Props) {
  const duracao = duracaoDaAta(ata)

  return (
    <Secao titulo="Dados gerais" icone="documento">
      <Campo rotulo="Título da reunião">
        {(id) => (
          <input
            id={id}
            className="entrada"
            value={ata.titulo}
            placeholder="Ex.: Reunião ordinária de julho"
            onChange={(evento) => onAlterar({ titulo: evento.target.value })}
          />
        )}
      </Campo>

      <div className="grade grade--dois">
        <Campo rotulo="Tipo de reunião">
          {(id) => (
            <select
              id={id}
              className="entrada"
              value={ata.tipo}
              onChange={(evento) =>
                onAlterar({ tipo: evento.target.value as TipoReuniao })
              }
            >
              {TIPOS_DISPONIVEIS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {ROTULOS_TIPO[tipo]}
                </option>
              ))}
            </select>
          )}
        </Campo>

        <Campo rotulo="Situação">
          {(id) => (
            <select
              id={id}
              className="entrada"
              value={ata.status}
              onChange={(evento) =>
                onAlterar({ status: evento.target.value as StatusAta })
              }
            >
              {STATUS_DISPONIVEIS.map((status) => (
                <option key={status} value={status}>
                  {ROTULOS_STATUS[status]}
                </option>
              ))}
            </select>
          )}
        </Campo>
      </div>

      <div className="grade grade--tres">
        <Campo rotulo="Data">
          {(id) => (
            <input
              id={id}
              className="entrada"
              type="date"
              value={ata.data}
              onChange={(evento) => onAlterar({ data: evento.target.value })}
            />
          )}
        </Campo>

        <Campo rotulo="Abertura">
          {(id) => (
            <input
              id={id}
              className="entrada"
              type="time"
              value={ata.horaInicio}
              onChange={(evento) => onAlterar({ horaInicio: evento.target.value })}
            />
          )}
        </Campo>

        <Campo
          rotulo="Encerramento"
          dica={
            duracao !== null && duracao > 0 ? `Duração: ${formatarDuracao(duracao)}` : undefined
          }
        >
          {(id) => (
            <input
              id={id}
              className="entrada"
              type="time"
              value={ata.horaFim}
              onChange={(evento) => onAlterar({ horaFim: evento.target.value })}
            />
          )}
        </Campo>
      </div>

      <Campo rotulo="Local">
        {(id) => (
          <input
            id={id}
            className="entrada"
            value={ata.local}
            placeholder="Ex.: Sala 3 — sede administrativa, ou videoconferência"
            onChange={(evento) => onAlterar({ local: evento.target.value })}
          />
        )}
      </Campo>
    </Secao>
  )
}
