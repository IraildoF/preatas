import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variante = 'primario' | 'secundario' | 'sutil' | 'perigo' | 'perigo-sutil'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  pequeno?: boolean
  bloco?: boolean
  children: ReactNode
}

export function Botao({
  variante = 'secundario',
  pequeno = false,
  bloco = false,
  className,
  type = 'button',
  children,
  ...resto
}: Props) {
  const classes = [
    'botao',
    `botao--${variante}`,
    pequeno ? 'botao--pequeno' : '',
    bloco ? 'botao--bloco' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button type={type} className={classes} {...resto}>
      {children}
    </button>
  )
}
