import type { Ata } from '../tipos/ata'
import { CartaoAta } from './CartaoAta'
import { Botao } from './ui/Botao'
import { Icone } from './ui/Icone'

interface Props {
  atas: Ata[]
  acervoVazio: boolean
  onNovaAta: () => void
  onLimparFiltros: () => void
  onEditar: (ata: Ata) => void
  onExportar: (ata: Ata) => void
  onDuplicar: (ata: Ata) => void
  onRemover: (ata: Ata) => void
}

export function ListaAtas({
  atas,
  acervoVazio,
  onNovaAta,
  onLimparFiltros,
  onEditar,
  onExportar,
  onDuplicar,
  onRemover,
}: Props) {
  if (atas.length === 0) {
    return acervoVazio ? (
      <div className="vazio">
        <Icone nome="documento" tamanho={28} />
        <p className="vazio__titulo">Nenhuma ata por aqui ainda</p>
        <p>
          Crie a primeira pré-ata para registrar participantes, pauta, deliberações e
          encaminhamentos da reunião.
        </p>
        <Botao variante="primario" onClick={onNovaAta}>
          <Icone nome="mais" />
          Criar primeira ata
        </Botao>
      </div>
    ) : (
      <div className="vazio">
        <Icone nome="busca" tamanho={28} />
        <p className="vazio__titulo">Nenhuma ata corresponde à busca</p>
        <p>Ajuste os termos ou volte a exibir todas as situações.</p>
        <Botao onClick={onLimparFiltros}>Limpar filtros</Botao>
      </div>
    )
  }

  return (
    <section className="lista-atas" aria-label="Atas registradas">
      {atas.map((ata) => (
        <CartaoAta
          key={ata.id}
          ata={ata}
          onEditar={() => onEditar(ata)}
          onExportar={() => onExportar(ata)}
          onDuplicar={() => onDuplicar(ata)}
          onRemover={() => onRemover(ata)}
        />
      ))}
    </section>
  )
}
