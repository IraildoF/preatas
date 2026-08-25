import type { Participante } from '../../tipos/ata'
import { criarParticipante } from '../../dominio/ata'
import { pluralizar } from '../../dominio/formato'
import { Botao } from '../ui/Botao'
import { Icone } from '../ui/Icone'
import { Secao } from '../ui/Secao'

interface Props {
  participantes: Participante[]
  onAlterar: (participantes: Participante[]) => void
}

export function SecaoParticipantes({ participantes, onAlterar }: Props) {
  const presentes = participantes.filter((item) => item.presente).length

  function atualizar(id: string, mudancas: Partial<Participante>) {
    onAlterar(
      participantes.map((item) => (item.id === id ? { ...item, ...mudancas } : item)),
    )
  }

  return (
    <Secao
      titulo="Participantes"
      icone="pessoas"
      contagem={
        participantes.length > 0
          ? `${pluralizar(presentes, 'presente', 'presentes')} de ${participantes.length}`
          : undefined
      }
    >
      {participantes.map((participante) => (
        <div className="item" key={participante.id}>
          <div className="grade grade--dois">
            <input
              className="entrada entrada--compacta"
              value={participante.nome}
              placeholder="Nome"
              aria-label="Nome do participante"
              onChange={(evento) => atualizar(participante.id, { nome: evento.target.value })}
            />
            <input
              className="entrada entrada--compacta"
              value={participante.cargo}
              placeholder="Cargo ou representação"
              aria-label="Cargo do participante"
              onChange={(evento) => atualizar(participante.id, { cargo: evento.target.value })}
            />
          </div>
          <div className="item__topo">
            <label
              className={participante.presente ? 'marcador marcador--ativo' : 'marcador'}
            >
              <input
                type="checkbox"
                checked={participante.presente}
                onChange={(evento) =>
                  atualizar(participante.id, { presente: evento.target.checked })
                }
              />
              {participante.presente ? 'Presente' : 'Ausente'}
            </label>
            <Botao
              variante="perigo-sutil"
              pequeno
              className="item__remover"
              aria-label="Remover participante"
              onClick={() =>
                onAlterar(participantes.filter((item) => item.id !== participante.id))
              }
            >
              <Icone nome="lixeira" tamanho={14} />
            </Botao>
          </div>
        </div>
      ))}

      <Botao bloco onClick={() => onAlterar([...participantes, criarParticipante()])}>
        <Icone nome="mais" />
        Adicionar participante
      </Botao>
    </Secao>
  )
}
