import { Botao } from './ui/Botao'
import { Modal } from './ui/Modal'

interface Props {
  titulo: string
  mensagem: string
  rotuloConfirmar: string
  onConfirmar: () => void
  onCancelar: () => void
}

export function DialogoConfirmacao({
  titulo,
  mensagem,
  rotuloConfirmar,
  onConfirmar,
  onCancelar,
}: Props) {
  return (
    <Modal
      titulo={titulo}
      onFechar={onCancelar}
      acoes={
        <>
          <Botao variante="sutil" onClick={onCancelar}>
            Cancelar
          </Botao>
          <Botao variante="perigo" onClick={onConfirmar}>
            {rotuloConfirmar}
          </Botao>
        </>
      }
    >
      <p>{mensagem}</p>
    </Modal>
  )
}
