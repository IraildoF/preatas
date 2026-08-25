import type { ItemPauta } from '../../tipos/ata'
import { criarItemPauta } from '../../dominio/ata'
import { pluralizar } from '../../dominio/formato'
import { Botao } from '../ui/Botao'
import { Icone } from '../ui/Icone'
import { Secao } from '../ui/Secao'

interface Props {
  pauta: ItemPauta[]
  onAlterar: (pauta: ItemPauta[]) => void
}

export function SecaoPauta({ pauta, onAlterar }: Props) {
  function atualizar(id: string, mudancas: Partial<ItemPauta>) {
    onAlterar(pauta.map((item) => (item.id === id ? { ...item, ...mudancas } : item)))
  }

  function mover(indice: number, destino: number) {
    if (destino < 0 || destino >= pauta.length) return
    const reordenada = [...pauta]
    const [movido] = reordenada.splice(indice, 1)
    reordenada.splice(destino, 0, movido)
    onAlterar(reordenada)
  }

  return (
    <Secao
      titulo="Pauta"
      icone="documento"
      contagem={pauta.length > 0 ? pluralizar(pauta.length, 'item', 'itens') : undefined}
    >
      {pauta.map((item, indice) => (
        <div className="item" key={item.id}>
          <div className="item__topo">
            <span className="item__ordem">{indice + 1}</span>
            <input
              className="entrada entrada--compacta"
              value={item.titulo}
              placeholder="Assunto do item"
              aria-label={`Título do item ${indice + 1}`}
              onChange={(evento) => atualizar(item.id, { titulo: evento.target.value })}
            />
            <Botao
              variante="sutil"
              pequeno
              aria-label="Mover item para cima"
              disabled={indice === 0}
              onClick={() => mover(indice, indice - 1)}
            >
              ↑
            </Botao>
            <Botao
              variante="sutil"
              pequeno
              aria-label="Mover item para baixo"
              disabled={indice === pauta.length - 1}
              onClick={() => mover(indice, indice + 1)}
            >
              ↓
            </Botao>
            <Botao
              variante="perigo-sutil"
              pequeno
              aria-label="Remover item de pauta"
              onClick={() => onAlterar(pauta.filter((atual) => atual.id !== item.id))}
            >
              <Icone nome="lixeira" tamanho={14} />
            </Botao>
          </div>
          <textarea
            className="entrada entrada--area"
            value={item.descricao}
            placeholder="Resumo da discussão, encaminhamentos preliminares e falas relevantes"
            aria-label={`Descrição do item ${indice + 1}`}
            onChange={(evento) => atualizar(item.id, { descricao: evento.target.value })}
          />
        </div>
      ))}

      <Botao bloco onClick={() => onAlterar([...pauta, criarItemPauta()])}>
        <Icone nome="mais" />
        Adicionar item de pauta
      </Botao>
    </Secao>
  )
}
