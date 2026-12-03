# Base fictícia reproduzível

Uma instalação demonstrativa nova cria dez zonas, 51 contas, 25 locais, 46 elevadores e 177 chamados. São os registros iniciais mais 40 colaboradores, 20 locais, 40 elevadores e 160 chamados adicionais. Há supervisão, técnicos e estágio em cada zona; chamados abertos, em andamento e resolvidos, prioridades A/B/C, períodos de trabalho, participação de estagiário e casos recorrentes por equipamento.

Os avatares são ilustrações claramente fictícias, servidas como oito arquivos PNG compartilhados. As 51 contas possuem foto, CPF com dígitos verificadores, e-mail de demonstração, telefone e admissão. O CPF gerado não passa por consulta oficial; não representa uma pessoa real identificada. Contatos usam `example.com` e números deliberadamente não discáveis. Não use os registros para contatar pessoas ou demonstrar dados de clientes reais.

As contas principais estão na tabela de acessos locais deste guia. As adicionais têm login `demonstracao.1` a `demonstracao.40`, na ordem do catálogo de dez zonas, quatro por zona: supervisor, dois técnicos e estagiário. Cada senha recebe salt individual, mesmo quando a senha da demonstração é igual. No modo remoto, é obrigatório configurar `DEMO_PASSWORD`; o padrão local conhecido é exclusivo de demonstração.

## Instalação nova

`npm start` inicializa e preenche uma base demonstrativa vazia. `DEMO_MODE=0` com banco remoto não cria esse catálogo. Reiniciar preserva registros e datas; a versão `operacao-ampliada-v1` em `inicializacoes_demo` impede repetir a ampliação. O preenchimento não cria notificações de atribuição retrospectivas. A rotina normal de SLA poderá criar alertas de registros vencidos existentes.

## Base demonstrativa existente

Não apague o banco para atualizar. Encerre o servidor, faça uma cópia completa de `.fieldiq/data` e execute:

```powershell
npm run demo:expandir
```

O comando é exclusivo do modo demonstrativo e usa transação. Reconhece o conjunto anterior de 40 colaboradores/elevadores `DEMO2-` para não repetir os 160 chamados. Se houver conjunto parcial, interrompe sem completar arbitrariamente. O marcador impede reaplicação.

Para as onze identidades conhecidas do seed original, matrícula, nome e login precisam corresponder. Apenas foto/CPF/contatos/admissão nulos são complementados; campos já preenchidos não são substituídos. Chamados, datas, históricos e equipes existentes não são reescritos. Se a base antiga já tiver registros adicionados pelo usuário, sua contagem final pode ser diferente de 177/51.

Isso é preparação de dados fictícios do próprio projeto, não importação nem compatibilidade com bases empresariais externas. Não existe menu ou arquivo de upload dessa função.

## Evidência

`test/demo.test.mjs` verifica quantidades, imagens existentes, CPF válido e único no catálogo, salt individual, contatos, isolamento, estágio e preservação na reaplicação. `test/browser-demo.mjs` verifica imagens decodificadas, pesquisa, gestão e catálogo de cargos em 390 e 1440 pixels. A identificação de recorrências continua sendo orientação; os exemplos não comprovam redução de custos ou eficácia em campo.

## Contas e dados de demonstração

Sem `DATABASE_URL`, o modo local cria dados fictícios e persiste as alterações em `.fieldiq/data`.

Na primeira inicialização da base demonstrativa são criadas **10 zonas, 51 contas — 50 colaboradores e 1 cliente —, 25 locais, 46 elevadores e 177 chamados**. Há supervisores, técnicos e estagiários por zona, avatares ilustrados, contatos fictícios, históricos e equipes. As datas são relativas à criação da base. Inicializações seguintes preservam os dados; migrações atualizam o esquema sem recriar chamados.

As 40 contas adicionais usam `demonstracao.1` até `demonstracao.40`, com a senha demonstrativa configurada. Bases existentes não recebem novos chamados automaticamente. O comando explícito `demo:expandir` reconhece a ampliação fictícia anterior para não duplicá-la. Consulte [Dados de demonstração](DADOS-DEMONSTRACAO.md).

| Perfil | Usuário local | Senha local | Escopo inicial |
| --- | --- | --- | --- |
| Técnico | `tecnico.capital` | `tk2026` | Barra da Tijuca, `cap-04`. |
| Supervisor | `supervisor.capital` | `tk2026` | Barra da Tijuca, `cap-04`. |
| Técnico | `tecnico.interior` | `tk2026` | Niterói, `int-01`. |
| Supervisor | `supervisor.interior` | `tk2026` | Niterói, `int-01`. |
| Administrativo / RH | `administrativo` | `tk2026` | Todas as zonas. |
| Cliente | `cliente.barra` | `tk2026` | Local demonstrativo da Barra. |

A tela interna oferece acessos rápidos para os perfis principais. Outros colaboradores, como Ana Ferreira, também possuem login na base fictícia; o conjunto está em [server/seed.mjs](../server/seed.mjs). O portal oferece o acesso rápido do cliente.

As senhas acima pertencem apenas à demonstração local. Em banco remoto demonstrativo, configure sua própria `DEMO_PASSWORD`; os botões de entrada com senha local conhecida não são exibidos.

## Dados da demonstração e escopo atual

A versão final do TCC não oferece importação de chamados nem migração de bases externas. O menu, as rotas, o leitor CSV/Excel/JSON, o conversor e os exemplos de upload foram retirados. Os cadastros são feitos nas telas; o histórico cresce com os atendimentos. A demonstração usa [seed.mjs](../server/seed.mjs) e [demo-extra.mjs](../server/demo-extra.mjs), na primeira inicialização de uma base demonstrativa vazia.

Esta alteração não apaga nem recria a base existente. Pessoas, fotos, zonas, locais, elevadores, chamados, participações e históricos já gravados continuam disponíveis conforme as permissões normais. A exportação de domínio na área Banco de dados é uma consulta de saída e continua disponível; não oferece restauração ou importação pela aplicação.

A importação poderá ser reconsiderada como trabalho futuro, com análise da origem, mapeamento e transformação de campos, conferência de vínculos e tratamento de erros. Não há promessa de compatibilidade automática com bancos de terceiros. O motivo é concentrar a entrega atual na gestão de atendimentos, indicadores e identificação de recorrências, com um escopo que possa ser demonstrado e explicado. A pesquisa documental anterior está em [Sistemas do setor e evolução futura](MIGRACAO-E-SISTEMAS-DO-SETOR.md).
