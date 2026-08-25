import { useMemo, useState } from 'react'
import type { Ata } from '../tipos/ata'
import { tituloExibicao, validarAta } from '../dominio/ata'
import { formatarDataHora } from '../dominio/formato'
import { ROTULOS_STATUS } from '../dominio/rotulos'
import { SecaoDadosGerais } from './secoes/SecaoDadosGerais'
import { SecaoDeliberacoes } from './secoes/SecaoDeliberacoes'
import { SecaoEncaminhamentos } from './secoes/SecaoEncaminhamentos'
import { SecaoParticipantes } from './secoes/SecaoParticipantes'
import { SecaoPauta } from './secoes/SecaoPauta'
import { TOM_POR_STATUS } from './tons'
import { Botao } from './ui/Botao'
import { Campo } from './ui/Campo'
import { Etiqueta } from './ui/Etiqueta'
import { Icone } from './ui/Icone'
import { Secao } from './ui/Secao'

interface Props {
  ataOriginal: Ata
  novaAta: boolean
  onSalvar: (ata: Ata) => void
  onCancelar: () => void
  onExportar: (ata: Ata) => void
}

export function EditorAta({
  ataOriginal,
  novaAta,
  onSalvar,
  onCancelar,
  onExportar,
}: Props) {
  const [rascunho, setRascunho] = useState<Ata>(ataOriginal)

  const pendencias = useMemo(() => validarAta(rascunho), [rascunho])
  const alterada = useMemo(
    () => JSON.stringify(rascunho) !== JSON.stringify(ataOriginal),
    [rascunho, ataOriginal],
  )

  function alterar(mudancas: Partial<Ata>) {
    setRascunho((atual) => ({ ...atual, ...mudancas }))
  }

  return (
    <div className="editor">
      <Botao variante="sutil" className="editor__voltar" onClick={onCancelar}>
        <Icone nome="voltar" />
        Voltar para a lista
      </Botao>

      <div className="editor__cabecalho">
        <div>
          <h2>{novaAta ? 'Nova pré-ata' : tituloExibicao(rascunho)}</h2>
          <p className="resumo__nota">
            {novaAta
              ? 'Preencha o que já se sabe; o restante pode ser completado depois.'
              : `Última edição em ${formatarDataHora(ataOriginal.atualizadaEm)}`}
          </p>
        </div>
        <Etiqueta tom={TOM_POR_STATUS[rascunho.status]}>
          {ROTULOS_STATUS[rascunho.status]}
        </Etiqueta>
        <div className="editor__acoes">
          <Botao onClick={() => onExportar(rascunho)}>
            <Icone nome="documento" />
            Pré-visualizar
          </Botao>
          <Botao variante="primario" disabled={!alterada} onClick={() => onSalvar(rascunho)}>
            <Icone nome="check" />
            {novaAta ? 'Criar ata' : 'Salvar alterações'}
          </Botao>
        </div>
      </div>

      {pendencias.length > 0 ? (
        <div className="pendencias" role="status">
          <strong>
            <Icone nome="alerta" tamanho={14} /> Pendências antes de finalizar
          </strong>
          <ul>
            {pendencias.map((pendencia) => (
              <li key={pendencia}>{pendencia}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <SecaoDadosGerais ata={rascunho} onAlterar={alterar} />

      <SecaoParticipantes
        participantes={rascunho.participantes}
        onAlterar={(participantes) => alterar({ participantes })}
      />

      <SecaoPauta pauta={rascunho.pauta} onAlterar={(pauta) => alterar({ pauta })} />

      <SecaoDeliberacoes
        deliberacoes={rascunho.deliberacoes}
        onAlterar={(deliberacoes) => alterar({ deliberacoes })}
      />

      <SecaoEncaminhamentos
        encaminhamentos={rascunho.encaminhamentos}
        onAlterar={(encaminhamentos) => alterar({ encaminhamentos })}
      />

      <Secao titulo="Observações" icone="lapis">
        <Campo rotulo="Registros complementares" dica="Justificativas de ausência, ressalvas e anexos citados.">
          {(id) => (
            <textarea
              id={id}
              className="entrada entrada--area"
              value={rascunho.observacoes}
              onChange={(evento) => alterar({ observacoes: evento.target.value })}
            />
          )}
        </Campo>
      </Secao>
    </div>
  )
}
