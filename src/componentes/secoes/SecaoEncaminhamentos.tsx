import type { Encaminhamento } from '../../tipos/ata'
import { criarEncaminhamento } from '../../dominio/ata'
import { dataDeHoje } from '../../dominio/formato'
import { Botao } from '../ui/Botao'
import { Campo } from '../ui/Campo'
import { Etiqueta } from '../ui/Etiqueta'
import { Icone } from '../ui/Icone'
import { Secao } from '../ui/Secao'

interface Props {
  encaminhamentos: Encaminhamento[]
  onAlterar: (encaminhamentos: Encaminhamento[]) => void
}

export function SecaoEncaminhamentos({ encaminhamentos, onAlterar }: Props) {
  const hoje = dataDeHoje()
  const concluidos = encaminhamentos.filter((item) => item.concluido).length

  function atualizar(id: string, mudancas: Partial<Encaminhamento>) {
    onAlterar(
      encaminhamentos.map((item) => (item.id === id ? { ...item, ...mudancas } : item)),
    )
  }

  return (
    <Secao
      titulo="Encaminhamentos"
      icone="check"
      contagem={
        encaminhamentos.length > 0
          ? `${concluidos} de ${encaminhamentos.length} concluídos`
          : undefined
      }
    >
      {encaminhamentos.map((encaminhamento) => {
        const atrasado =
          !encaminhamento.concluido &&
          encaminhamento.prazo !== '' &&
          encaminhamento.prazo < hoje

        return (
          <div className="item" key={encaminhamento.id}>
            <div className="item__topo">
              <label
                className={
                  encaminhamento.concluido ? 'marcador marcador--ativo' : 'marcador'
                }
              >
                <input
                  type="checkbox"
                  checked={encaminhamento.concluido}
                  onChange={(evento) =>
                    atualizar(encaminhamento.id, { concluido: evento.target.checked })
                  }
                />
                {encaminhamento.concluido ? 'Concluído' : 'Em aberto'}
              </label>
              {atrasado ? (
                <Etiqueta tom="perigo">
                  <Icone nome="alerta" tamanho={13} />
                  Prazo vencido
                </Etiqueta>
              ) : null}
              <Botao
                variante="perigo-sutil"
                pequeno
                className="item__remover"
                aria-label="Remover encaminhamento"
                onClick={() =>
                  onAlterar(
                    encaminhamentos.filter((item) => item.id !== encaminhamento.id),
                  )
                }
              >
                <Icone nome="lixeira" tamanho={14} />
              </Botao>
            </div>

            <input
              className="entrada entrada--compacta"
              value={encaminhamento.descricao}
              placeholder="O que precisa ser feito"
              aria-label="Descrição do encaminhamento"
              onChange={(evento) =>
                atualizar(encaminhamento.id, { descricao: evento.target.value })
              }
            />

            <div className="grade grade--dois">
              <Campo rotulo="Responsável">
                {(id) => (
                  <input
                    id={id}
                    className="entrada entrada--compacta"
                    value={encaminhamento.responsavel}
                    placeholder="Quem conduz"
                    onChange={(evento) =>
                      atualizar(encaminhamento.id, { responsavel: evento.target.value })
                    }
                  />
                )}
              </Campo>
              <Campo rotulo="Prazo">
                {(id) => (
                  <input
                    id={id}
                    className="entrada entrada--compacta"
                    type="date"
                    value={encaminhamento.prazo}
                    onChange={(evento) =>
                      atualizar(encaminhamento.id, { prazo: evento.target.value })
                    }
                  />
                )}
              </Campo>
            </div>
          </div>
        )
      })}

      <Botao bloco onClick={() => onAlterar([...encaminhamentos, criarEncaminhamento()])}>
        <Icone nome="mais" />
        Adicionar encaminhamento
      </Botao>
    </Secao>
  )
}
