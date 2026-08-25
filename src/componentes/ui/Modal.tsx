import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'

interface Props {
  titulo: string
  largo?: boolean
  onFechar: () => void
  children: ReactNode
  acoes: ReactNode
}

export function Modal({ titulo, largo = false, onFechar, children, acoes }: Props) {
  const tituloId = useId()
  const caixa = useRef<HTMLDivElement>(null)

  useEffect(() => {
    caixa.current?.focus()

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'Escape') onFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [onFechar])

  return (
    <div
      className="sobreposicao"
      onMouseDown={(evento) => {
        if (evento.target === evento.currentTarget) onFechar()
      }}
    >
      <div
        ref={caixa}
        className={largo ? 'modal modal--largo' : 'modal'}
        role="dialog"
        aria-modal="true"
        aria-labelledby={tituloId}
        tabIndex={-1}
      >
        <h2 id={tituloId} className="modal__titulo">
          {titulo}
        </h2>
        <div className="modal__corpo">{children}</div>
        <div className="modal__acoes">{acoes}</div>
      </div>
    </div>
  )
}
