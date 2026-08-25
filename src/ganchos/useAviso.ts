import { useCallback, useEffect, useRef, useState } from 'react'

/** Mensagem temporária exibida no rodapé, no estilo "toast". */
export function useAviso(duracaoMs = 3200) {
  const [mensagem, setMensagem] = useState<string | null>(null)
  const temporizador = useRef<number | undefined>(undefined)

  const avisar = useCallback(
    (texto: string) => {
      setMensagem(texto)
      window.clearTimeout(temporizador.current)
      temporizador.current = window.setTimeout(() => setMensagem(null), duracaoMs)
    },
    [duracaoMs],
  )

  useEffect(() => () => window.clearTimeout(temporizador.current), [])

  return { mensagem, avisar }
}
