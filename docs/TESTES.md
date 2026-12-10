# Testes e verificações

## Regras, API e build

```sh
node scripts/check-repository.mjs
npm run check
npm test
npm run build
```

Os testes usam bases fictícias isoladas. Eles cobrem autenticação, autorização por perfil e zona, vínculos dos clientes, atendimento, equipes, histórico, anexos, conflitos de edição, métricas, recorrências, notificações, push, demonstração e persistência. O adaptador remoto é exercitado com um pool simulado; isso não substitui testes em um PostgreSQL hospedado.

O teste de Web Push usa a biblioteca real para cifrar o transporte e uma rede simulada para inspecionar as mensagens. O recebimento individual no iPhone também foi confirmado durante a avaliação da demonstração, mas o resumo de avisos acumulados e a revogação física após logout continuam pendentes. As [configurações e limites](PUSH-E-PUBLICACAO.md) distinguem implementação, envio e exibição no aparelho.

## Repositório e documentação

`node scripts/check-repository.mjs` confere os caminhos que seriam versionados e os links relativos dos arquivos Markdown, incluindo suas seções. Arquivos privados são recusados mesmo se forem adicionados à força no Git. O script não lê o conteúdo de um arquivo privado para exibi-lo.

O workflow [Verificações](../.github/workflows/verificacoes.yml) executa esses controles, sintaxe, testes, build, auditoria de dependências e Gitleaks. As ações são fixadas por commit e usam permissões de leitura. Não existe etapa de deploy ou carregamento de credenciais da Vercel/banco. O Gitleaks oculta valores na saída e não publica relatórios como artefatos ou comentários.

Os testes de `test/repository.test.mjs` incluem caminhos privados e links quebrados em uma pasta temporária. A configuração de proteção das branches permanece uma etapa do painel do GitHub, descrita em [Proteção do repositório](PROTECAO-DO-REPOSITORIO.md).

## Interface

As suítes de navegador usam Playwright, Edge instalado no computador e WebKit quando disponível. Para preparar o WebKit no Windows:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path (Get-Location) '.fieldiq\browsers'
npx playwright install webkit
```

| Comando | Cobertura |
| --- | --- |
| `npm run test:browser` | Navegação geral, larguras responsivas e tentativa de XSS. |
| `node test/browser-operations.mjs` | Operações e filtros em celular/tablet. |
| `node test/browser-followups.mjs` | Rascunhos, cargos, visualização de imagens, cliente e triagem. |
| `node test/browser-team.mjs` | Colaboração entre contas, conflitos, assumir e liberar. |
| `node test/browser-review.mjs` | Tabelas, prioridades, Meus chamados, perfis e inclusão pela supervisão. |
| `node test/browser-notifications.mjs` | Central, leitura, rascunhos e troca de conta. |
| `node test/browser-push.mjs` | Inscrição, service worker e logout, com entrega simulada. |
| `node test/browser-demo.mjs` | Base ampliada, avatares e consulta por zona. |
| `node test/browser-demo-login.mjs` | Seis atalhos de apresentação, encaminhamento ao portal, larguras de 320 a 1440 px e acessibilidade do login. |
| `node test/browser-theme.mjs` | Temas claro/escuro, telas da equipe e cliente, gráficos, teclado, preferência do dispositivo, persistência e sincronização entre abas sem perder rascunhos. |
| `node test/browser-portal-tracking.mjs` | Acompanhamento, contatos da equipe, triagem revisada e peças solicitadas. |

As verificações já exercitaram telas entre 320 e 1440 pixels, incluindo dimensões de iPhone e tablet, e usam axe para apontar problemas de acessibilidade. As capturas e os relatórios ficam em `test-results/`, fora do Git. Resultados e motivos das entregas são registrados no [CHANGELOG](../CHANGELOG.md).

## Como interpretar os resultados

Uma suíte aprovada demonstra o comportamento dos cenários que executou, na versão e no ambiente avaliados. Emulação de tamanho e motor WebKit não equivalem a uso em um iPhone físico. Ausência de alertas no axe não representa certificação integral de acessibilidade; auditoria de dependências sem alertas não prova ausência de vulnerabilidades.

Persistência remota, entrega física de push e restauração de backup exigem verificações próprias. Os dados fictícios não comprovam redução de custos ou melhora operacional em uma empresa. As pendências permanecem no [estado dos requisitos](REVISAO-DE-REQUISITOS.md).
