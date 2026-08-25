import { Botao } from './ui/Botao'
import { Icone } from './ui/Icone'

interface Props {
  onNovaAta: () => void
}

export function Cabecalho({ onNovaAta }: Props) {
  return (
    <header className="cabecalho">
      <div className="cabecalho__interno">
        <div className="cabecalho__marca">
          <div className="cabecalho__selo" aria-hidden="true">
            PA
          </div>
          <div>
            <h1 className="cabecalho__titulo">Pré-Atas</h1>
            <p className="cabecalho__legenda">
              Rascunhos, revisão e acompanhamento de atas de reunião
            </p>
          </div>
        </div>
        <div className="cabecalho__acoes">
          <Botao variante="primario" onClick={onNovaAta}>
            <Icone nome="mais" />
            Nova ata
          </Botao>
        </div>
      </div>
    </header>
  )
}
