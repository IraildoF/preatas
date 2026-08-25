import { useMemo, useState } from 'react'
import type { Ata } from './tipos/ata'
import { criarAta, tituloExibicao } from './dominio/ata'
import { CONSULTA_INICIAL, filtrarAtas } from './dominio/consulta'
import type { Consulta } from './dominio/consulta'
import { resumir } from './dominio/estatisticas'
import { dataDeHoje } from './dominio/formato'
import { useAtas } from './ganchos/useAtas'
import { useAviso } from './ganchos/useAviso'
import { BarraConsulta } from './componentes/BarraConsulta'
import { Cabecalho } from './componentes/Cabecalho'
import { DialogoConfirmacao } from './componentes/DialogoConfirmacao'
import { DialogoExportar } from './componentes/DialogoExportar'
import { EditorAta } from './componentes/EditorAta'
import { ListaAtas } from './componentes/ListaAtas'
import { PainelResumo } from './componentes/PainelResumo'
import { Icone } from './componentes/ui/Icone'

type Visao = { tipo: 'lista' } | { tipo: 'editor'; ata: Ata; nova: boolean }

export function App() {
  const { atas, salvar, remover, duplicar } = useAtas()
  const { mensagem, avisar } = useAviso()

  const [visao, setVisao] = useState<Visao>({ tipo: 'lista' })
  const [consulta, setConsulta] = useState<Consulta>(CONSULTA_INICIAL)
  const [exportando, setExportando] = useState<Ata | null>(null)
  const [removendo, setRemovendo] = useState<Ata | null>(null)

  const visiveis = useMemo(() => filtrarAtas(atas, consulta), [atas, consulta])
  const resumo = useMemo(() => resumir(atas, dataDeHoje()), [atas])

  function abrirNova() {
    setVisao({ tipo: 'editor', ata: criarAta(), nova: true })
  }

  function aoSalvar(ata: Ata) {
    salvar(ata)
    setVisao({ tipo: 'lista' })
    avisar(
      visao.tipo === 'editor' && visao.nova
        ? 'Ata criada com sucesso.'
        : 'Alterações salvas.',
    )
  }

  function aoDuplicar(ata: Ata) {
    const copia = duplicar(ata.id)
    if (copia) avisar(`Cópia de "${tituloExibicao(ata)}" criada como rascunho.`)
  }

  function aoConfirmarRemocao() {
    if (!removendo) return
    remover(removendo.id)
    avisar(`"${tituloExibicao(removendo)}" foi excluída.`)
    setRemovendo(null)
  }

  return (
    <div className="aplicacao">
      <Cabecalho onNovaAta={abrirNova} />

      <main className="conteudo">
        {visao.tipo === 'lista' ? (
          <div className="pilha">
            <PainelResumo resumo={resumo} />
            <BarraConsulta consulta={consulta} onAlterar={setConsulta} />
            <ListaAtas
              atas={visiveis}
              acervoVazio={atas.length === 0}
              onNovaAta={abrirNova}
              onLimparFiltros={() => setConsulta(CONSULTA_INICIAL)}
              onEditar={(ata) => setVisao({ tipo: 'editor', ata, nova: false })}
              onExportar={setExportando}
              onDuplicar={aoDuplicar}
              onRemover={setRemovendo}
            />
          </div>
        ) : (
          <EditorAta
            key={visao.ata.id}
            ataOriginal={visao.ata}
            novaAta={visao.nova}
            onSalvar={aoSalvar}
            onCancelar={() => setVisao({ tipo: 'lista' })}
            onExportar={setExportando}
          />
        )}
      </main>

      <footer className="rodape">
        As atas ficam salvas apenas neste navegador. Exporte em Markdown para arquivar ou
        compartilhar.
      </footer>

      {exportando ? (
        <DialogoExportar
          ata={exportando}
          onFechar={() => setExportando(null)}
          onAvisar={avisar}
        />
      ) : null}

      {removendo ? (
        <DialogoConfirmacao
          titulo="Excluir ata"
          mensagem={`"${tituloExibicao(removendo)}" será removida deste navegador. Essa ação não pode ser desfeita.`}
          rotuloConfirmar="Excluir"
          onConfirmar={aoConfirmarRemocao}
          onCancelar={() => setRemovendo(null)}
        />
      ) : null}

      {mensagem ? (
        <div className="aviso" role="status">
          <Icone nome="check" tamanho={15} />
          {mensagem}
        </div>
      ) : null}
    </div>
  )
}
