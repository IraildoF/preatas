import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Ata } from '../tipos/ata'
import { carregarAtas, salvarAtas } from '../armazenamento/repositorio'
import { atasDeExemplo } from '../dominio/exemplo'
import { ordenarAtas } from '../dominio/consulta'
import { novoId } from '../dominio/identificador'

export interface AcervoDeAtas {
  atas: Ata[]
  salvar: (ata: Ata) => void
  remover: (id: string) => void
  duplicar: (id: string) => Ata | null
}

function estadoInicial(): Ata[] {
  const guardadas = carregarAtas()
  if (guardadas !== null) return ordenarAtas(guardadas, 'data_desc')
  return atasDeExemplo()
}

export function useAtas(): AcervoDeAtas {
  const [atas, setAtas] = useState<Ata[]>(estadoInicial)

  useEffect(() => {
    salvarAtas(atas)
  }, [atas])

  const salvar = useCallback((ata: Ata) => {
    const atualizada: Ata = { ...ata, atualizadaEm: new Date().toISOString() }
    setAtas((anteriores) => {
      const existe = anteriores.some((item) => item.id === atualizada.id)
      if (!existe) return [atualizada, ...anteriores]
      return anteriores.map((item) => (item.id === atualizada.id ? atualizada : item))
    })
  }, [])

  const remover = useCallback((id: string) => {
    setAtas((anteriores) => anteriores.filter((item) => item.id !== id))
  }, [])

  const duplicar = useCallback(
    (id: string): Ata | null => {
      const origem = atas.find((item) => item.id === id)
      if (!origem) return null

      const agora = new Date().toISOString()
      const copia: Ata = {
        ...structuredClone(origem),
        id: novoId(),
        titulo: `${origem.titulo} (cópia)`.trim(),
        status: 'rascunho',
        criadaEm: agora,
        atualizadaEm: agora,
      }
      setAtas((anteriores) => [copia, ...anteriores])
      return copia
    },
    [atas],
  )

  return useMemo(
    () => ({ atas, salvar, remover, duplicar }),
    [atas, salvar, remover, duplicar],
  )
}
