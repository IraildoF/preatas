import type { ReactNode } from 'react'
import type { NomeIcone } from './Icone'
import { Icone } from './Icone'

interface Props {
  titulo: string
  icone: NomeIcone
  contagem?: string
  children: ReactNode
}

export function Secao({ titulo, icone, contagem, children }: Props) {
  return (
    <section className="secao">
      <div className="secao__cabecalho">
        <Icone nome={icone} />
        <h3 className="secao__titulo">{titulo}</h3>
        {contagem ? <span className="secao__contagem">{contagem}</span> : null}
      </div>
      <div className="secao__corpo">{children}</div>
    </section>
  )
}
