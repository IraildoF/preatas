import { useId } from 'react'
import type { ReactElement } from 'react'

interface Props {
  rotulo: string
  dica?: string
  /** Recebe o `id` gerado para associar o rótulo ao controle. */
  children: (id: string) => ReactElement
}

export function Campo({ rotulo, dica, children }: Props) {
  const id = useId()

  return (
    <div className="campo">
      <label className="campo__rotulo" htmlFor={id}>
        {rotulo}
      </label>
      {children(id)}
      {dica ? <span className="campo__dica">{dica}</span> : null}
    </div>
  )
}
