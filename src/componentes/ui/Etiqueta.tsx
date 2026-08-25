import type { ReactNode } from 'react'

export type TomEtiqueta = 'neutra' | 'info' | 'sucesso' | 'atencao' | 'perigo'

interface Props {
  tom?: TomEtiqueta
  children: ReactNode
}

export function Etiqueta({ tom = 'neutra', children }: Props) {
  return <span className={`etiqueta etiqueta--${tom}`}>{children}</span>
}
