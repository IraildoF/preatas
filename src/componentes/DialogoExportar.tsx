import { useMemo, useState } from 'react'
import type { Ata } from '../tipos/ata'
import { nomeDoArquivo, paraMarkdown } from '../dominio/exportar'
import { Botao } from './ui/Botao'
import { Icone } from './ui/Icone'
import { Modal } from './ui/Modal'

interface Props {
  ata: Ata
  onFechar: () => void
  onAvisar: (mensagem: string) => void
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    return false
  }
}

export function DialogoExportar({ ata, onFechar, onAvisar }: Props) {
  const markdown = useMemo(() => paraMarkdown(ata), [ata])
  const [copiando, setCopiando] = useState(false)

  async function aoCopiar() {
    setCopiando(true)
    const copiado = await copiar(markdown)
    setCopiando(false)
    onAvisar(
      copiado
        ? 'Markdown copiado para a área de transferência.'
        : 'Não foi possível copiar; selecione o texto manualmente.',
    )
  }

  function aoBaixar() {
    const arquivo = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(arquivo)
    const ancora = document.createElement('a')
    ancora.href = url
    ancora.download = nomeDoArquivo(ata)
    ancora.click()
    URL.revokeObjectURL(url)
    onAvisar(`Arquivo ${nomeDoArquivo(ata)} gerado.`)
  }

  return (
    <Modal
      titulo="Pré-visualização em Markdown"
      largo
      onFechar={onFechar}
      acoes={
        <>
          <Botao variante="sutil" onClick={onFechar}>
            Fechar
          </Botao>
          <Botao onClick={aoCopiar} disabled={copiando}>
            <Icone nome="copiar" />
            {copiando ? 'Copiando…' : 'Copiar'}
          </Botao>
          <Botao variante="primario" onClick={aoBaixar}>
            <Icone nome="baixar" />
            Baixar .md
          </Botao>
        </>
      }
    >
      <pre className="previa">{markdown}</pre>
    </Modal>
  )
}
