import type { Ata } from '../tipos/ata'
import {
  contarPresentes,
  duracaoDaAta,
  progressoEncaminhamentos,
  tituloExibicao,
} from '../dominio/ata'
import { formatarData, formatarDuracao, pluralizar } from '../dominio/formato'
import { ROTULOS_STATUS, ROTULOS_TIPO } from '../dominio/rotulos'
import { TOM_POR_STATUS } from './tons'
import { Botao } from './ui/Botao'
import { Etiqueta } from './ui/Etiqueta'
import { Icone } from './ui/Icone'

interface Props {
  ata: Ata
  onEditar: () => void
  onExportar: () => void
  onDuplicar: () => void
  onRemover: () => void
}

export function CartaoAta({ ata, onEditar, onExportar, onDuplicar, onRemover }: Props) {
  const duracao = duracaoDaAta(ata)
  const progresso = progressoEncaminhamentos(ata)
  const titulo = tituloExibicao(ata)

  return (
    <article className="cartao">
      <div className="cartao__topo">
        <h3 className="cartao__titulo">{titulo}</h3>
        <Etiqueta tom={TOM_POR_STATUS[ata.status]}>{ROTULOS_STATUS[ata.status]}</Etiqueta>
      </div>

      <div className="cartao__meta">
        <span>
          <Icone nome="calendario" tamanho={14} />
          {ata.data ? formatarData(ata.data) : 'sem data'}
        </span>
        {duracao !== null && duracao > 0 ? (
          <span>
            <Icone nome="relogio" tamanho={14} />
            {formatarDuracao(duracao)}
          </span>
        ) : null}
        {ata.local.trim() ? (
          <span>
            <Icone nome="local" tamanho={14} />
            {ata.local}
          </span>
        ) : null}
      </div>

      <div className="cartao__indicadores">
        <Etiqueta tom="info">{ROTULOS_TIPO[ata.tipo]}</Etiqueta>
        <Etiqueta>
          <Icone nome="pessoas" tamanho={13} />
          {pluralizar(contarPresentes(ata), 'presente', 'presentes')}
        </Etiqueta>
        <Etiqueta>{pluralizar(ata.pauta.length, 'item de pauta', 'itens de pauta')}</Etiqueta>
      </div>

      {progresso.total > 0 ? (
        <div className="cartao__progresso">
          <div className="barra">
            <div
              className={
                progresso.percentual === 100
                  ? 'barra__preenchimento barra__preenchimento--completa'
                  : 'barra__preenchimento'
              }
              style={{ width: `${progresso.percentual}%` }}
            />
          </div>
          <p className="resumo__nota">
            {progresso.concluidos} de {progresso.total} encaminhamentos concluídos
          </p>
        </div>
      ) : null}

      <div className="cartao__acoes">
        <Botao pequeno onClick={onEditar} aria-label={`Editar ${titulo}`}>
          <Icone nome="lapis" tamanho={14} />
          Editar
        </Botao>
        <Botao
          variante="sutil"
          pequeno
          onClick={onExportar}
          aria-label={`Exportar ${titulo}`}
        >
          <Icone nome="documento" tamanho={14} />
          Exportar
        </Botao>
        <Botao
          variante="sutil"
          pequeno
          onClick={onDuplicar}
          aria-label={`Duplicar ${titulo}`}
        >
          <Icone nome="copiar" tamanho={14} />
          Duplicar
        </Botao>
        <Botao
          variante="perigo-sutil"
          pequeno
          onClick={onRemover}
          aria-label={`Excluir ${titulo}`}
        >
          <Icone nome="lixeira" tamanho={14} />
        </Botao>
      </div>
    </article>
  )
}
