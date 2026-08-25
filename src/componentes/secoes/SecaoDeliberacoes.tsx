import type { Deliberacao, ResultadoDeliberacao } from '../../tipos/ata'
import { criarDeliberacao } from '../../dominio/ata'
import { pluralizar } from '../../dominio/formato'
import { RESULTADOS_DISPONIVEIS, ROTULOS_RESULTADO } from '../../dominio/rotulos'
import { TOM_POR_RESULTADO } from '../tons'
import { Botao } from '../ui/Botao'
import { Campo } from '../ui/Campo'
import { Etiqueta } from '../ui/Etiqueta'
import { Icone } from '../ui/Icone'
import { Secao } from '../ui/Secao'

interface Props {
  deliberacoes: Deliberacao[]
  onAlterar: (deliberacoes: Deliberacao[]) => void
}

export function SecaoDeliberacoes({ deliberacoes, onAlterar }: Props) {
  function atualizar(id: string, mudancas: Partial<Deliberacao>) {
    onAlterar(
      deliberacoes.map((item) => (item.id === id ? { ...item, ...mudancas } : item)),
    )
  }

  return (
    <Secao
      titulo="Deliberações"
      icone="check"
      contagem={
        deliberacoes.length > 0
          ? pluralizar(deliberacoes.length, 'registro', 'registros')
          : undefined
      }
    >
      {deliberacoes.map((deliberacao) => (
        <div className="item" key={deliberacao.id}>
          <div className="item__topo">
            <Etiqueta tom={TOM_POR_RESULTADO[deliberacao.resultado]}>
              {ROTULOS_RESULTADO[deliberacao.resultado]}
            </Etiqueta>
            <Botao
              variante="perigo-sutil"
              pequeno
              className="item__remover"
              aria-label="Remover deliberação"
              onClick={() =>
                onAlterar(deliberacoes.filter((item) => item.id !== deliberacao.id))
              }
            >
              <Icone nome="lixeira" tamanho={14} />
            </Botao>
          </div>

          <textarea
            className="entrada entrada--area"
            value={deliberacao.descricao}
            placeholder="Descreva o que foi deliberado"
            aria-label="Descrição da deliberação"
            onChange={(evento) =>
              atualizar(deliberacao.id, { descricao: evento.target.value })
            }
          />

          <div className="grade grade--dois">
            <Campo rotulo="Resultado">
              {(id) => (
                <select
                  id={id}
                  className="entrada entrada--compacta"
                  value={deliberacao.resultado}
                  onChange={(evento) =>
                    atualizar(deliberacao.id, {
                      resultado: evento.target.value as ResultadoDeliberacao,
                    })
                  }
                >
                  {RESULTADOS_DISPONIVEIS.map((resultado) => (
                    <option key={resultado} value={resultado}>
                      {ROTULOS_RESULTADO[resultado]}
                    </option>
                  ))}
                </select>
              )}
            </Campo>

            <Campo rotulo="Votos (favor / contra / abstenções)">
              {(id) => (
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    id={id}
                    className="entrada entrada--compacta entrada--numero"
                    type="number"
                    min={0}
                    value={deliberacao.votosFavor}
                    aria-label="Votos a favor"
                    onChange={(evento) =>
                      atualizar(deliberacao.id, {
                        votosFavor: Math.max(0, Number(evento.target.value) || 0),
                      })
                    }
                  />
                  <input
                    className="entrada entrada--compacta entrada--numero"
                    type="number"
                    min={0}
                    value={deliberacao.votosContra}
                    aria-label="Votos contra"
                    onChange={(evento) =>
                      atualizar(deliberacao.id, {
                        votosContra: Math.max(0, Number(evento.target.value) || 0),
                      })
                    }
                  />
                  <input
                    className="entrada entrada--compacta entrada--numero"
                    type="number"
                    min={0}
                    value={deliberacao.abstencoes}
                    aria-label="Abstenções"
                    onChange={(evento) =>
                      atualizar(deliberacao.id, {
                        abstencoes: Math.max(0, Number(evento.target.value) || 0),
                      })
                    }
                  />
                </div>
              )}
            </Campo>
          </div>
        </div>
      ))}

      <Botao bloco onClick={() => onAlterar([...deliberacoes, criarDeliberacao()])}>
        <Icone nome="mais" />
        Registrar deliberação
      </Botao>
    </Secao>
  )
}
