# Histórico de alterações e seus motivos

Este histórico registra o problema que motivou cada entrega e seu efeito na aplicação. Os commits publicados mantêm seus identificadores; as explicações abaixo complementam suas mensagens.

## 2026-12-10 — modo escuro na equipe e no portal

**Motivo:** oferecer a primeira opção de aparência solicitada para acessibilidade, mantendo leitura e navegação consistentes também em ambientes escuros.

**Alteração:** alternância claro/escuro no login, no menu da equipe, em Meu perfil → Aparência e no portal do cliente. Sem preferência anterior, acompanha o dispositivo; a escolha fica salva no navegador e sincroniza entre abas. O tema é aplicado antes das folhas de estilo. Cores de superfícies, textos, formulários, etiquetas, detalhes, anexos, notificações e gráficos acompanham a aparência, preservando o roxo/laranja. A troca mantém sessões e rascunhos, funciona por teclado e informa o estado do botão às tecnologias assistivas. Se o armazenamento estiver bloqueado, a alternância continua funcionando na página aberta.

**Verificação:** 66 testes aprovados, sintaxe de 60 arquivos, build e links conferidos. Edge em 320/834/1440 px: 48 scans axe sem violações nos cenários avaliados, incluindo login, telas da equipe, gráficos, detalhes de chamado, cadastro, notificações e portal. Verificadas persistência, troca por teclado, sincronização entre abas sem descartar rascunhos, preferência do sistema e falha de armazenamento. Não houve teste físico em iPhone nem certificação integral de acessibilidade.

## 2026-12-10 — acesso direto aos perfis de demonstração

**Motivo:** os botões existentes só apareciam na instalação local e exigiam sua senha padrão, dificultando a apresentação da versão hospedada.

**Alteração:** a demonstração remota pode habilitar `DEMO_QUICK_LOGIN=1` junto de `DEMO_MODE=1`. Seis botões entram nas contas fictícias fixas de Técnico/Supervisor da Barra e de Niterói, Administrativo / RH e Cliente, com encaminhamento ao portal. O servidor emite a sessão sem divulgar ou alterar senhas; confere conta ativa e identidade predefinida e limita tentativas. O login convencional e as permissões por zona permanecem disponíveis. Documentação explicita o acesso público aos perfis fictícios e a exclusão desse recurso de instalações com dados reais.

**Verificação:** 63 testes aprovados, sintaxe de 59 arquivos e build. A suíte de navegador conferiu os seis perfis em 320/1440 px, o botão do portal e o login em 320/390/834/1440 px, sem cortes, erros de página ou violações nos scans axe. Os testes da API cobrem bloqueio fora da demonstração, contas arbitrárias/inativas, origem externa, limite de tentativas, sessão, logout e isolamento por zona. Testes de navegador em Edge; não equivalem a um teste físico no iPhone.

## 2026-12-02 — nomes próprios do projeto

A branch de trabalho passa a se chamar `desenvolvimento`. Links, clone, verificação automática, proposta de proteção e instruções de publicação acompanham esse nome. O teste de independência de provedor usa nomes genéricos para configurações antigas. As regras da aplicação e o banco permanecem os mesmos.

A migração foi preparada em paralelo. Domínio, banco, credenciais e histórico de atendimentos foram preservados. Vínculos de ambiente e agendamento da hospedagem acompanham a nova branch. Commits anteriores não foram reescritos por essa mudança de nomenclatura.

A primeira publicação passou no health, mas não reconheceu uma sessão do destino anterior; a troca do alias foi revertida. A integração havia associado a nova branch a uma base isolada, com 177 chamados, enquanto a base em uso tinha 179. Após autorização, a base isolada recebeu outro nome e a base existente passou a `preview/desenvolvimento`, mantendo IDs e endpoints. A nova prévia reconheceu sessões anteriores de Cliente, Técnico, Supervisor e Administrativo, com os mesmos registros. A configuração de push manteve chave pública e inscrições; a invocação do novo agendamento terminou com sucesso. O domínio passou ao destino validado e a agenda anterior foi desativada. Procedimento e evidências em [Migração de nomes](docs/MIGRACAO-DE-NOMES.md).

## 2026-12-02 — documentação organizada e verificações do repositório

O README concentrava instalação, regras, API e relatos de revisão em quase 700 linhas. A apresentação foi reescrita e o detalhamento reunido em guias de funcionalidades, instalação, arquitetura, API e testes. Os diagramas foram preservados e o modelo de dados atualizado com acompanhamento do cliente e peças. O caminho antigo da arquitetura aponta para o guia atual.

Para reduzir publicação acidental de dados privados, o projeto passa a conferir caminhos versionados e links Markdown, além de procurar segredos com Gitleaks no GitHub Actions. Os jobs usam permissões de leitura, ações fixadas por commit, instalação sem scripts e nenhuma credencial da hospedagem. SECURITY.md descreve relato de falhas e tratamento de credenciais; a proposta de proteção contra exclusão/force push está documentada e em JSON, mas exige ativação no painel. A senha demonstrativa local e os acessos do site não foram alterados.

Verificação: 59 testes de regras/API/repositório aprovados, sintaxe de 58 arquivos JavaScript, build e links locais conferidos; auditoria de dependências sem alertas conhecidos. Gitleaks 8.30.1 inspecionou o histórico disponível. Uma expressão de acesso a variável de ambiente foi reconhecida como falso positivo e recebeu exceção apenas pelo fingerprint histórico. Um token sintético em repositório isolado foi recusado, inclusive no mesmo caminho. Não houve reescrita de histórico, merge na main, alteração do banco ou ativação automática das regras do GitHub.

## 2026-11-30 — acompanhamento do cliente, triagem revisada e peças solicitadas

**Motivo:** o cliente precisava acompanhar o aceite e encontrar os contatos da equipe. A supervisão precisava organizar relatos incompletos sem apagar o original. Também foi solicitado registro de peças/quantidades para futura integração logística.

**Alteração:** portal com etapas, horários, responsável e contatos profissionais da equipe atual das solicitações próprias. Triagem revisa título/descrição e define criticidade; guarda versão pública separada, preservando original e SLA, sem revelar notas internas posteriores. Peças solicitadas admite nomes livres e quantidades, permissões de equipe/gestão, autoria e histórico; catálogo/exportação por zona. Migrações 010/011 preservam dados. Não envia pedidos à logística nem comprova compra/uso.

**Validação:** 57 testes de regras/API, 57 arquivos JavaScript e build aprovados. Portal em 320/390/834/1440 px e peças em 390 px com cinco scans axe sem violações, sem transbordamento ou erros JavaScript nos cenários. Campos, duas peças, triagem e preservação do acompanhamento aberto exercitados. Dados/contatos fictícios; emulação não comprova uso físico ou funcionamento de serviços futuros.

## 2026-11-30 — teste push imediato e agenda de notificações

**Motivo:** o teste anterior apenas enfileirava o aviso e a demonstração não tinha rotina periódica ativa. O responsável não recebeu o teste no iPhone; a conta técnica estava sem inscrições ativas, compatível com a revogação por troca de senha/logout. Era necessário tornar o diagnóstico verificável e separar implementação de validação física.

**Alteração:** Enviar teste agora tenta imediatamente apenas o novo registro da própria conta, depois do commit. Resposta informa aceitação do serviço, retentativa pendente ou envio não confirmado; não afirma exibição no aparelho. O envio geral permanece na fila persistente. `vercel.json` declara `notificacoes` com Vercel Schedules a cada 15 minutos e jitter de 15 minutos, sem plano pago. Rota exige segredo, recusa cabeçalhos de cron falsificados, não usa cache e registra somente contadores. README e documentos distinguem código, configuração, ativação de Preview e recebimento físico.

**Evidência remota anterior à alteração:** execução autenticada em 30/11 processou 25 entregas e o serviço real aceitou 24. Isso não comprova qual aparelho exibiu os avisos. Conta técnica sem inscrição ativa; novo teste físico depende de reativação. Schedules novos em Preview começam inativos; a ativação e execução periódica precisam de conferência na plataforma.

**Validação local:** 52 testes de regras/API aprovados, incluindo dez de push com isolamento da tentativa imediata, manutenção da fila antiga, falha transitória e inscrição expirada. Teste de navegador em 390/1440 px com dois scans axe sem violações; envio simulado e confirmação distinta de exibição no aparelho. Sintaxe de 54 arquivos, build e 76 links locais aprovados. Relatórios e credenciais permanecem privados.

## 2026-11-28 — endereço de avaliação sem login da Vercel

**Motivo:** o endereço longo da branch dificultava o compartilhamento e a proteção da Vercel impedia técnicos e clientes sem conta da plataforma de avaliar o FieldIQ.

**Alteração:** criado `fieldiq-tcc.vercel.app`, gratuito, vinculado à branch de trabalho e à prévia validada. Exceção pública restrita a esse alias, preservando a proteção das outras prévias e o login/permissões do FieldIQ. Técnico da Barra e cliente receberam senhas individuais no banco remoto, distintas do Administrativo; arquivo de compartilhamento permanece privado. Documentado que a configuração pertence à plataforma e que o iPhone deve instalar o aplicativo pelo novo hostname.

**Verificação:** navegador novo sem bypass abriu área interna e portal com 200; API sem sessão retornou 401. Ambos os logins individuais passaram, com zona/locais vinculados e acesso administrativo recusado; suas senhas não autenticam o Administrativo. Interface móvel em 390 px sem transbordamento ou erros JavaScript nos cenários conferidos. Não houve compra de domínio, alteração do banco local, merge, promoção a produção ou validação de push físico.

## 2026-11-28 — instalação reproduzível no build da Vercel

**Causa de configuração confirmada ao final:** o projeto Vercel estava usando a raiz antiga `fieldiqarchives`. O erro da tentativa com comando Node explícito revelou `/vercel/path0/fieldiqarchives/scripts/build-vercel.mjs`. O npm anterior conseguia localizar o package.json da pasta superior e gerar a página, enquanto as entradas da API ficavam fora da raiz examinada. Root Directory foi corrigido para a raiz do repositório. A configuração final volta a `functions`/`api/handler.js`, sem builders legados ou script especial de empacotamento. As tentativas abaixo ficam registradas como diagnóstico, não como arquitetura final. A nova prévia verificará o funcionamento completo.

**API disponível:** a prévia `65d3b2f` passou a alcançar a função, retornando 503 de inicialização do banco, em vez do 404 da plataforma. Acrescentado log limitado ao código técnico do erro, sem mensagem, stack ou URL de conexão, para diagnosticar o PostgreSQL com privacidade. A resposta ao navegador continua genérica e sem cache.

**Compatibilidade PostgreSQL/pooler:** o log remoto confirmou `08P01`. O adaptador enviava `search_path` como opção de abertura; a documentação do [Neon](https://neon.com/docs/connect/connection-pooling) descreve a restrição e orienta `SET LOCAL` dentro da transação. O adaptador remoto agora abre transação para consultas e operações agrupadas, define o schema localmente e garante commit/rollback/liberação; descarta a conexão se rollback falhar. Migrações preservadas, com ajuste do SET durante execução remota, sem reescrever arquivos SQL já aplicados. Três testes adicionais verificam concorrência, parâmetros, rollback e descarte. A validação do banco publicado será registrada após a próxima prévia.

**Inicialização ampliada:** a primeira requisição da prévia `58c217b` alcançou o PostgreSQL, mas excedeu o limite antigo de 60 segundos durante a preparação da demonstração. Limite da função ajustado para 300 segundos, disponível no Fluid Compute, para permitir concluir a transação inicial. Isso não altera o SLA dos chamados; a próxima validação precisa confirmar a conclusão e as requisições seguintes.

### Validação operacional da prévia

**Resultado:** a prévia `b8642d6` passou com PostgreSQL Neon Free. Dados iniciais: 177 chamados e 51 pessoas. Verificados login Administrativo/Supervisor/técnicos/Cliente, zona e campos privados, portal e escrita real. Criado somente um chamado fictício de verificação, #178, incluída Ana Ferreira pela supervisão, iniciado e concluído pelo responsável, com histórico, horários e notificação. Outra zona recebeu 404; nova consulta preservou o encerramento. Interface em 390/1440 px e portal móvel sem erros JavaScript ou transbordamento nos cenários conferidos. 54 arquivos JavaScript e 50 testes de regras/API aprovados. O banco local do usuário não foi modificado nesta etapa.

**Configuração e limites:** chaves VAPID e segredo de rotina preparados somente para Preview, sem segredos no GitHub. Acrescentados à publicação estática os cabeçalhos de segurança já presentes na API, porque a CDN não passa pelo Express. A conferência desses cabeçalhos e da configuração push será feita na próxima prévia. Não há agendador remoto ativo, push físico comprovado, merge ou publicação de produção. Capturas, credenciais de demonstração e dados de testes ficam privados.

**Conferência final em `f4e3d3e`:** servidor push disponível, ativação acessível no perfil, rotina sem segredo recusada e execução autenticada aprovada. Avaliação inicial com 94 avisos, repetições sem novos eventos com zero; nenhum dispositivo inscrito, portanto zero envios ao provedor. Os 178 chamados permaneceram após o novo deploy. Cabeçalhos estáticos e bloqueio de script inline confirmados em contextos independentes de 390/1440 px; duas verificações axe adicionais sem violações. Dashboard, central carregada, preferências e portal capturados; nenhum erro JavaScript nos cenários. O responsável indicou iPhone e recebeu os passos para a validação física, ainda pendente.

**Motivo:** após autorização da equipe na Vercel, os logs da prévia `241e062` confirmaram `ENOENT` ao copiar `node_modules/chart.js/dist/chart.umd.js`. O build precisava instalar suas dependências antes de preparar os recursos locais.

**Alteração:** `vercel.json` passa a declarar `npm ci --omit=dev`, usando o lockfile e incluindo as bibliotecas de interface e servidor em dependências de produção. README e revisão de requisitos registram a causa confirmada, o acesso liberado e a ausência de configuração de banco remoto no projeto.

**Verificação:** instalação limpa em pasta isolada, 97 pacotes de produção instalados, auditoria sem vulnerabilidades e `npm run build` aprovado sem reutilizar `node_modules` da aplicação. A operação com banco remoto e push real depende das etapas descritas na revisão de requisitos; a correção do build não equivale à aplicação publicada e validada.

### Encaminhamento da API e conexão do banco

**Motivo:** a prévia `dfe3a22` atingiu READY e serviu a página com 200, mas `/api/config` e as tentativas de acesso à entrada retornaram 404. O destino da regra usava o caminho de código `/api/index.mjs`.

**Alteração:** encaminhar para a rota `/api` da entrada compartilhada. O responsável conectou Neon no plano Free, com `DATABASE_URL` privada; demonstração e senha gerada foram configuradas somente na branch de Preview, sem preencher produção. Credenciais permanecem fora do GitHub. A validação completa da prévia continua em andamento e será registrada após a confirmação do servidor e banco.

**Conferência adicional:** a tentativa com destino `/api` continuou retornando 404 na prévia `7926070`. A entrada foi padronizada como `api/handler.js` (ES module pelo package.json), com destino explícito `/api/handler`, sem alterar as regras da aplicação ou acessar o banco local. Essa entrada precisa ser confirmada pela próxima implantação; as tentativas anteriores não representam login ou persistência aprovados.

**Build da função:** a prévia `2ecfd58` também retornou 404 na API. A configuração passa a declarar builders Node/static-build com versões fixadas, incluindo SQL e o destino da função com extensão, conforme a saída desse builder. Trata-se de configuração de compatibilidade com `builds`; a documentação da Vercel prefere autodetecção/`functions` para novos projetos. A disponibilidade remota precisa ser verificada após o deploy.

### Pacote explícito no Build Output API

**Motivo:** as tentativas por autodetecção e builders não disponibilizaram a API; as respostas remotas continuaram em 404, incluindo o teste sem cache. O build de publicação agora produz o formato oficial v3 com a função Node e estáticos explícitos, sem depender de descoberta de arquivos.

**Alteração:** `scripts/build-vercel.mjs` gera `static/`, `functions/api.func` e as rotas do formato v3. `server/vercel.mjs` mantém a entrada compartilhada, inclui resposta 503 sem cache quando o banco está indisponível e usa o runtime Node.js 24 no pacote. Lista explícita de diretórios inclui SQL e módulos compartilhados, sem copiar `.env`, `.fieldiq`, sessões ou backups. `npm start` e o banco local continuam com a entrada de servidor existente.

**Verificação:** build com dependências de produção instalado em pasta isolada, importação da função empacotada sem depender dos arquivos externos, inspeção do conteúdo/tamanho e retorno 503 sem cache nas duas tentativas sem banco; 54 arquivos JavaScript conferidos. A confirmação remota e o teste de login/PostgreSQL continuam necessários.

## 2026-11-27 — Web Push e base fictícia reproduzível

**Motivo:** a central interna não entrega avisos com o aplicativo fechado. A demonstração ampla anterior existia apenas na base local e precisava ser reproduzível sem restaurar a importação retirada. O responsável confirmou push genérico na tela bloqueada e avatares ilustrados.

**Alterações:** migrações 008/009, inscrições por dispositivo, fila transacional com retentativas, assinatura/cifragem Web Push, service worker sem cache de páginas/API, manifesto/ícones e preferências em Meu perfil. Consentimento explícito, vínculo opaco, abertura autorizada e revogação no logout/troca de credenciais. Alertas pendentes obsoletos são cancelados. Rotina externa protegida preparada, sem agendamento remoto automático. Seed ampliado versionado com 177 chamados, 51 contas e fotos/contatos fictícios; comando explícito reconhece a ampliação anterior e preserva campos existentes. Biblioteca `web-push` 4.0.0 e licença MPL-2.0 registradas. README, revisão de requisitos e guias de configuração/segurança atualizados.

**Verificação:** 53 arquivos JavaScript, build e 47 testes aprovados. Suítes gerais, operações, tabelas/equipes, rascunhos/portal, central, push e demonstração aprovadas; 86 verificações axe sem violações nos cenários executados, com larguras de 320–1440 px e WebKit em dimensões de iPhone. Push usa serviço simulado: verificados cifragem real, inscrição, propriedade, fila, falhas, vínculo do service worker, abertura e logout. Não houve envio a provedores reais. Base demonstrativa nova validada com 177 chamados/51 contas. Na instância da rede, cópia completa com banco encerrado e comparação anterior/posterior preservaram 179 chamados, históricos/equipes/períodos, 52 pessoas, locais/elevadores, solicitações e campos já preenchidos; apenas dados nulos de identidades conhecidas foram complementados. A demonstração anterior foi reconhecida sem duplicação.

**Limites:** push real permanece desativado na instância HTTP local. HTTPS, par VAPID privado, PostgreSQL remoto, agendador e aparelhos físicos exigem configuração/verificação. Integração Vercel localizada, aguardando instalação/autorização do responsável para consultar a falha da prévia. Não houve merge na main nem implantação externa validada. Esses passos estão detalhados na [revisão de requisitos](docs/REVISAO-DE-REQUISITOS.md).

## 2026-11-27 — central individual, eventos e lembretes locais de SLA

**Motivo:** histórico do chamado e confirmações breves não avisavam cada colaborador nem organizavam pendências pessoais. O responsável escolheu sino com painel lateral/tela inteira e avisos sem som, mantendo o fluxo de 75% do SLA e vencimento.

**Alterações:** migração 007 para notificações persistentes e deduplicadas; central com filtros, contador, paginação e leitura. Atribuição, equipe, liberação, solicitação e lembrete de cliente geram avisos na mesma transação da ação. A rotina local avalia SLA a cada minuto e possui rota protegida para agendamento externo. Notificações são limitadas a destinatário, perfil e zona; ações próprias não exibem toast redundante. Consultar a central dentro do chamado preserva o rascunho. Documentação de referências e comportamento em [Notificações](docs/NOTIFICACOES.md).

**Verificação:** regras de destinatário, leitura, concorrência com novos avisos, eventos por zona e limiares de 75%/vencimento testados com relógio controlado e banco isolado. Interface exercitada em Edge/WebKit, com filtro, leitura, vínculo ao chamado e troca de conta. Resultados finais desta etapa registrados no commit; push, agendamento remoto e publicação continuam como etapas seguintes.

## 2026-11-26 — revisão visual, inclusão pela supervisão e conferência dos pedidos

**Motivo:** cabeçalhos ordenáveis usavam botões sem estilo; prioridades antigas eram mostradas como códigos em minúsculas e faziam a seta mudar sem reorganizar chamados. Supervisores não tinham o seletor de inclusão de técnicos. Outros pedidos recentes estavam apenas parcialmente implementados e sem uma relação honesta das pendências.

**Alterações:** estilos e ícones compartilhados para ordenação, ordenação antes da paginação, controles para celular/tablet, leitura compatível com prioridades antigas e migração 006 para A/B/C. Na Visão geral, a gestão define o primeiro responsável mesmo sem atribuição anterior e inclui participantes em Aberto/Em andamento, com autoria, nome e horário no histórico, sem reiniciar SLA. Concluídos Meus chamados, perfil detalhado e consulta de contatos pelo supervisor; cadastro/alteração de usuários é exclusivo do Administrativo, sem CPF/login nas respostas ao supervisor. CPF e credenciais também ficam fora das consultas de banco e dos dados de sessão compartilhados. Corrigidos filtros contextuais de navegação, rótulos, seletores estreitos e organização do histórico no celular. A identificação de recorrências usa somente comparação local; o complemento LLM foi retirado. Acrescentados CSP, documentação de segurança/privacidade e auditoria dos requisitos, com notificações e seed ampliado explicitamente pendentes.

**Verificação:** 39 arquivos JavaScript, build e 32 testes de regras/API aprovados. Suíte geral em dez áreas e oito larguras (320–1440 px), incluindo WebKit; suites de operações, rascunhos/portal e equipe aprovadas. Ao todo, 77 verificações axe sem violações nos cenários executados. Revisão dedicada com 29 capturas em 320/390/834/1440 px; inspeção das capturas e correções de campos cortados no celular. Na base em uso, conferida a ordenação real crescente/decrescente em Meus chamados para supervisor e técnico. Cópia completa local com banco encerrado; após atualização, comparação confirmou preservação de 179 chamados, históricos/equipes, 52 pessoas, 25 locais, 46 elevadores, 10 zonas e duas solicitações, além da conversão autorizada das prioridades. Backups, capturas e dados privados não são publicados.

**Pendências e limites:** central de notificações, eventos individuais, lembretes de SLA, Web Push e seed ampliado com fotos/contatos ainda precisam ser implementados. Publicação HTTPS, validação de banco remoto e testes em aparelhos físicos continuam separados da verificação local. Na conferência remota, a prévia automática da Vercel do commit `af36bb0` recebeu status de falha; não foi possível confirmar a causa porque os logs exigem autenticação da Vercel indisponível no ambiente. Detalhes em [Revisão de requisitos](docs/REVISAO-DE-REQUISITOS.md) e [Segurança e privacidade](docs/SEGURANCA-E-PRIVACIDADE.md). Sem integração automática à main ou implantação externa.

## 2026-11-26 — retirada da importação do escopo final do TCC

**Motivo:** o responsável decidiu concentrar a apresentação na gestão dos chamados, indicadores e identificação de recorrências. A compatibilização de bases externas depende de análise e mapeamento de cada origem e fica como possibilidade futura, em vez de compor a entrega atual.

**Alterações:** removidos menu, tela, estado, leitura CSV/Excel/JSON, conversor, gerador do pacote adicional, exemplos públicos e endpoints de importação e migração de dados. Retirada a biblioteca Excel carregada por CDN e seus estilos exclusivos. O catálogo operacional do banco não apresenta mais o histórico de importações. Os cadastros continuam pelas telas próprias, e a exportação de domínio permanece disponível. A triagem do cliente preserva a abertura original por uma opção interna específica, mantendo o SLA. README, guias e testes foram alinhados ao escopo; a pesquisa de sistemas permanece como referência para uma eventual evolução futura.

**Preservação:** as migrações de esquema 001 a 005 e as estruturas históricas permanecem por compatibilidade, sem função de importação ativa. Não houve exclusão de registros nem recriação da base. Antes da atualização foi feita cópia local de segurança. A comparação anterior/posterior preservou 10 zonas, 52 pessoas com suas fotos, 25 locais, 46 elevadores, 179 chamados com históricos e vínculos de equipe e 2 solicitações de clientes.

**Verificação:** 32 arquivos JavaScript e 26 testes automatizados aprovados, incluindo tentativas nas rotas retiradas sem alteração dos dados e preservação do SLA na triagem. A suíte geral passou nas nove telas e oito larguras, de 320 a 1440 px, incluindo WebKit e 14 verificações axe sem violações. Outros 18 cenários axe em 320, 390 e 1440 px conferiram rascunhos, cargos, fotos, cliente e triagem, também sem violações. Build, links locais e diff conferidos. Na instância em rede, os endpoints retirados responderam 404 e o resumo criptográfico dos dados comparados permaneceu idêntico.

## 2026-11-20 — espaçamento da nova solicitação no portal

**Motivo:** detalhes do problema, aviso de encaminhamento e botão de envio apareciam encostados. A classe de organização do formulário estava definida apenas no CSS do painel interno, que não é carregado pelo portal do cliente.

**Alterações:** o CSS do próprio portal organiza o formulário em grade com 24 px entre blocos, sem margem adicional no aviso. O botão de envio tem altura mínima de 44 px e ocupa a largura disponível no celular. O ajuste é restrito ao formulário de nova solicitação.

**Verificação:** medidos 24 px entre detalhes/aviso e aviso/botão no Edge em 320, 390, 768 e 1440 px e no WebKit em 390 px, sem rolagem horizontal e com cinco verificações axe sem violações. Capturas locais do formulário revisadas; build e diff conferidos. Nenhuma solicitação foi enviada durante essa verificação visual.

## 2026-11-20 — importação unificada com revisão dos registros

**Motivo:** “Importar uma base completa” e “Importar um arquivo” levavam ao mesmo resultado para o JSON de demonstração, mas sugeriam operações distintas. O responsável pediu uma única área e a possibilidade de conferir o conteúdo incluído antes de gravar.

**Alterações:** um campo de seleção/arraste identifica chamados ou uma base completa e mantém toda a revisão no painel. Removido o formulário separado de migração. Resumo de categorias, fotos incorporadas, referências identificadas por nome/código, campos dos registros, categorias expansíveis, busca sem acentos e paginação de cinco registros. O fluxo é selecionar → conferir/validar → confirmar. A validação de chamados usa transação com pontos de recuperação por linha e reversão final, detectando duplicados/erros sem gravar domínio ou histórico de importação. A confirmação revalida e preserva o tratamento por linha; a base completa permanece atômica. Supervisores continuam limitados à zona; bases completas exigem Administrativo. Requisições concorrentes pelo botão são impedidas e erros ficam no painel. Exemplos continuam disponíveis para download.

**Verificação:** 40 arquivos JavaScript, build e 37 testes automatizados aprovados. Teste dedicado no Edge/WebKit em 320, 390 e 1440 px, com 15 verificações axe sem violações nos cenários finais, cobrindo entrada única, fotos, busca, paginação, validação sem gravação, confirmação, duplicados e orientação de supervisor. Testes de importação usaram banco separado em memória. Scripts de navegador anteriores foram adaptados ao novo fluxo. Após cópia local de segurança e reinicialização do servidor, a revisão e validação também foram conferidas no endereço da rede, preservando os 17 chamados e as zero importações da base em uso. A rota exclusiva de validação sempre simula, mesmo com sinalização de confirmação; um servidor antigo a rejeita sem gravar. Não foi feita importação automática na base em uso.

## 2026-11-20 — reconhecimento da base fictícia na importação

**Motivo:** selecionar `demonstracao-fieldiq.json` no campo comum convertia o pacote inteiro em um único chamado vazio, mostrando “Título não informado” e equipamento ausente. O fluxo de migração existia em uma entrada separada e não era descoberto pelo reconhecimento do arquivo.

**Alterações:** o campo comum identifica o formato `fieldiq-legado-v1` e abre a prévia completa para o Administrativo, com as quantidades reais de cadastros. Supervisores recebem orientação sobre o perfil necessário, sem tratar o pacote como chamado nem ampliar permissões. JSONs incompatíveis são rejeitados na leitura; listas e chamados individuais continuam aceitos. A tela destaca a base completa, mantém validação e confirmação explícitas e dá nome acessível ao botão de remover arquivo no celular. Reenvios já importados mostram quantidades como criadas, sem sugerir nova criação.

**Verificação:** 39 arquivos JavaScript, build e 33 testes automatizados aprovados. Teste específico no Edge/WebKit em 320, 390 e 1440 px, com 9 verificações axe sem violações: seleção pelo campo comum, validação sem gravação, confirmação com 160 chamados, reenvio sem duplicação, bloqueio orientado para supervisor e prévia de chamados simples. Toda importação de teste usou banco isolado em memória; a base do usuário não foi importada automaticamente. O servidor local já entrega os arquivos atualizados; o navegador precisa recarregar a página.

## 2026-11-20 — acesso pela rede local no Windows

**Motivo:** o responsável pediu acesso para outras pessoas na mesma rede. O servidor padrão escuta apenas em `127.0.0.1`, endereço que não aceita conexões de outros aparelhos.

**Alterações:** inicializador `INICIAR-FIELDIQ-REDE.cmd` e script PowerShell que detectam uma conexão IPv4 com gateway, mostram os endereços das áreas interna e do cliente e vinculam o servidor ao IP selecionado. A regra de firewall é limitada ao executável Node, porta, endereço, interface, perfil e sub-rede detectados, sem mudar o perfil geral do Windows. Inclui consulta sem alterações, configuração isolada, desativação e escolha explícita de interface/porta. O inicializador original permanece disponível; não há publicação na internet.

**Verificação:** sintaxe PowerShell, detecção da rede, configuração e reaplicação da regra, inspeção dos filtros e vínculo TCP no IPv4 da rede aprovados. O inicializador recusou iniciar uma segunda instância enquanto a porta estava ocupada. O servidor local existente respondeu `200` em saúde e `401` na consulta de dados sem sessão. `git diff --check` aprovado. A instância existente foi preservada: é preciso encerrá-la com `Ctrl+C` e usar o inicializador de rede. Acesso HTTP da aplicação a partir de outro aparelho ainda não testado.

## 2026-11-20 — documentação completa e padrão de manutenção

**Motivo:** o responsável solicitou que todos os arquivos e commits do projeto estivessem no GitHub, com um README completo e a justificativa das alterações atuais e futuras.

**Alterações:** README reorganizado com as funções das dez áreas e do portal, permissões de responsáveis e participantes, fluxos de atendimento, indicadores, arquivos, IA, importação, modelo de dados, configuração, API, comandos, testes e limites. Acrescentados CONTRIBUTING, AGENTS e este histórico. A documentação distingue código publicado, integração à branch principal, implantação e dados que precisam permanecer privados.

**Verificação:** revisão das descrições contra as rotas, módulos, migrações, scripts e configuração do repositório; 51 links/âncoras locais, 36 rotas, 9 scripts npm e 4 commits históricos conferidos. Esta entrega é documental e não altera as funções da aplicação.

## Entregas funcionais já publicadas

### Portal do cliente, equipes, desatribuição e celular

Commit: [fca474d](https://github.com/andradehub/fieldiqv1/commit/fca474d454675d5217b95bf00d8d8fe4e065736a).

**Motivo:** o cadastro perdia conteúdo em cliques acidentais, imagens não podiam ser examinadas adequadamente, cargos precisavam ser digitados e os filtros cortavam opções no celular. O atendimento precisava comportar equipe, saída sem conclusão e solicitação do cliente em uma interface própria.

**Efeito:** rascunhos em memória, visualizador com zoom, cargos por perfil com estagiário de campo, base fictícia completa, participantes com tempos individuais, assumir/liberar sem reiniciar SLA e portal com triagem e lembretes internos. Filtros móveis passaram a exibir todas as situações.

**Verificação registrada:** 39 arquivos JavaScript, build e 29 testes automatizados aprovados; fluxos em Edge/WebKit e 58 verificações axe nos cenários finais. A atualização local preservou os 17 chamados e as 10 contas anteriores, com cópia de segurança. O arquivo fictício foi validado em banco separado, sem importação automática na base do usuário.

### Anexos, gestão de usuários e migração de legado

Commit: [8aee3bd](https://github.com/andradehub/fieldiqv1/commit/8aee3bdd251e7f96044660d22bef640d41237307).

**Motivo:** o feedback sobre a demonstração exigia persistência verificável e atualização do atendimento pelo técnico. O responsável acrescentou evidências por arquivos, um perfil Administrativo / RH, cadastro por zona e reaproveitamento de dados anteriores.

**Efeito:** anexos autenticados no PostgreSQL, gestão de técnicos/supervisores com CPF e contatos, isolamento de consultas por zona, botões e horários de atendimento, migração atômica e conversão de CSV. Os tempos e indicadores passaram a usar os eventos de trabalho e datas do chamado.

**Verificação registrada:** 22 testes automatizados aprovados e fluxos de interface verificados. O isolamento regional anterior passou a ser por zona; a conta administrativa recebeu visão geral.

### Reorganização da interface

Commit: [e922e78](https://github.com/andradehub/fieldiqv1/commit/e922e78ea4870ce3d21f8003e30ab036babcf69f).

**Motivo:** o responsável pediu uma interface profissional e limpa, preservando as cores e priorizando consulta e atendimento em celulares e tablets.

**Efeito:** navegação por tarefas, componentes reutilizáveis, fonte e ícones locais, cartões no celular, paginação, filtros, formulários em etapas e detalhes em abas. O frontend foi separado em estado/serviços, componentes e telas, com estilos organizados por responsabilidade.

**Verificação registrada:** sintaxe, build, 13 testes automatizados e verificações de interface em oito larguras, incluindo WebKit em dimensões de iPhone.

### Banco persistente e recuperação de recorrências

Commit: [b496666](https://github.com/andradehub/fieldiqv1/commit/b4966663d1baad9f8e658a13b3ce8be085cd13c6).

**Motivo:** o protótipo precisava de banco funcional, histórico por elevador e apoio ao técnico com base em problemas recorrentes, em vez de depender de dados voláteis de demonstração.

**Efeito:** API Node/Express, PostgreSQL persistente local ou remoto configurável, autenticação, permissões, equipamentos, histórico transacional, encerramento com solução, importação e análise de casos anteriores com evidências. A síntese generativa ficou opcional.

**Limites preservados nas entregas seguintes:** testes locais não comprovam uma implantação em nuvem. A análise por similaridade não confirma diagnóstico, e testes com respostas simuladas não equivalem à avaliação de um provedor generativo real.

## Próximas entradas

Novas entregas relevantes devem registrar **Motivo**, **Alterações/Efeito**, **Verificação** e limites materiais. Não liste uma função planejada como implementada nem um teste não executado como aprovado. O padrão das mensagens de commit e da publicação está em [CONTRIBUTING.md](CONTRIBUTING.md).
