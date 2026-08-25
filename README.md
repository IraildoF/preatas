# Pré-Atas

Aplicação web para redigir, revisar e acompanhar **atas de reunião**. A proposta é
registrar a reunião enquanto ela acontece — ainda em forma de pré-ata — e só depois
fechar o documento, sem que campos obrigatórios impeçam o registro no momento da fala.

Os dados ficam no `localStorage` do navegador; não há servidor nem cadastro.

## Recursos

- **Cadastro completo da reunião**: título, tipo, situação, data, horários de abertura e
  encerramento (com duração calculada), local e observações.
- **Participantes** com cargo e controle de presença.
- **Pauta** ordenável, com resumo da discussão por item.
- **Deliberações** com resultado (aprovada, reprovada, adiada) e apuração de votos.
- **Encaminhamentos** com responsável, prazo, conclusão e destaque de prazo vencido.
- **Pendências para finalizar**: a ata aponta o que falta sem bloquear o salvamento.
- **Busca e filtros**: busca sem acentuação por título, participante, pauta, deliberação,
  local e observações; filtro por situação e quatro ordenações.
- **Indicadores**: atas por situação, encaminhamentos em aberto, prazos vencidos e
  participantes distintos.
- **Exportação em Markdown**: pré-visualização, cópia para a área de transferência e
  download do arquivo `.md`.
- **Duplicação** de atas para reaproveitar a estrutura de reuniões recorrentes.
- Interface responsiva em português, com tema claro e escuro conforme o sistema.

## Requisitos

- Node.js 20.19 ou superior (recomendado: 22 LTS)
- npm 10 ou superior

## Como executar

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173`.

## Scripts

| Script               | O que faz                                          |
| -------------------- | -------------------------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento com recarga automática |
| `npm run build`      | Verificação de tipos e build de produção em `dist` |
| `npm run preview`    | Serve localmente o resultado do build              |
| `npm run lint`       | Análise estática com oxlint                        |
| `npm test`           | Executa os testes uma vez                          |
| `npm run test:watch` | Testes em modo interativo                          |

## Organização do código

```
src/
├── tipos/           # Contratos de dados (Ata, Participante, Deliberação, …)
├── dominio/         # Regras puras: validação, busca, indicadores, exportação
├── armazenamento/   # Leitura e gravação no localStorage, com saneamento
├── ganchos/         # Hooks React de estado (acervo de atas, avisos)
└── componentes/     # Interface: lista, editor, seções e primitivas de UI
```

A pasta `dominio` não importa nada de React: são funções puras cobertas por testes,
o que mantém as regras de negócio verificáveis sem renderizar componentes.

O módulo `armazenamento/repositorio.ts` valida campo por campo o conteúdo lido do
navegador, em vez de confiar no JSON gravado. Assim, dados de uma versão anterior ou
editados à mão não derrubam a aplicação.

## Testes

```bash
npm test
```

A suíte cobre formatação de datas e durações (incluindo reuniões que atravessam a
meia-noite), validação de atas, busca e ordenação, cálculo de indicadores, geração do
Markdown e a ida e volta pelo `localStorage`.

## Próximos passos

- Exportação em PDF e em formato editável (`.docx`)
- Modelos reutilizáveis de pauta por tipo de reunião
- Importação e exportação do acervo completo em JSON, para backup
- Sincronização opcional com um servidor, para uso compartilhado
- Assinatura e registro de aprovação da ata finalizada
