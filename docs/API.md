# Referência da API

## API e regras de autenticação

Todas as rotas abaixo usam o prefixo `/api`. A sessão é um cookie `fieldiq_session` HTTP-only, com `SameSite=Lax`, duração de 12 horas e atributo `Secure` em produção. O banco guarda o hash do token, não o token original.

### Rotas públicas e sessão

| Método e rota | Função |
| --- | --- |
| `GET /health` | Estado básico da API; não representa uma verificação completa do banco. |
| `GET /config` | Indicar modo demonstrativo e disponibilidade dos acessos rápidos. |
| `POST /auth/login` | Autenticar `login` e `senha` de uma conta ativa. |
| `POST /auth/demo` | Com os atalhos habilitados, recebe `login` de uma das seis contas fictícias predefinidas e cria uma sessão normal, sem enviar senha ao navegador. Recusa contas arbitrárias, desativadas ou com identidade/perfil divergente. Limite de 60 tentativas por IP a cada 15 minutos por instância. |
| `POST /auth/logout` | Invalidar a sessão autenticada. |
| `GET /bootstrap` | Dados internos autorizados; para cliente, retorna indicação de uso do portal. |

### Chamados, equipes e patrimônio

| Método e rota | Função |
| --- | --- |
| `POST /chamados` | Criar chamado pela gestão. |
| `PATCH /chamados/:id` | Editar campos permitidos ao perfil, com `revisao`. |
| `POST /chamados/:id/responsabilidade` | `acao: assumir` ou `liberar`, com revisão atual. |
| `POST /chamados/:id/equipe` | Participar com a própria conta; a gestão pode indicar `matricula`. |
| `DELETE /chamados/:id/equipe/:matricula` | Sair/remover participação permitida. |
| `GET /chamados/:id/atendimentos` | Consultar períodos e autoria do trabalho. |
| `POST /chamados/:id/atendimento` | `acao: iniciar`, `pausar` ou `concluir`; revisão e solução quando exigidas. |
| `POST /locais` | Cadastrar local no escopo da gestão. |
| `POST /elevadores` | Cadastrar equipamento vinculado a local autorizado. |
| `PATCH /perfil` | Alterar a foto da própria conta interna. |
| `GET /usuarios` | Administrativo: cadastros com CPF mascarado. Supervisor: apenas contatos de técnicos da própria zona, sem CPF ou login. |
| `POST /usuarios` | Administrativo cadastra usuário. Supervisor/técnico recebem 403. |
| `PATCH /usuarios/:matricula` | Exclusivo do Administrativo: cadastro, acesso, zona, situação ou vínculos admitidos. |
| `GET /tecnicos/:matricula` | Perfil detalhado e chamados associados, limitado à zona; técnico consulta apenas o próprio perfil. |

A rota antiga `POST /equipe` não deve ser usada para transferências. Ela bloqueia supervisores e, para Administrativo, responde com orientação de usar Gestão de usuários.

### Arquivos, análise de recorrências e banco

| Método e rota | Função |
| --- | --- |
| `GET /chamados/:id/anexos` | Listar metadados dos anexos. |
| `POST /chamados/:id/anexos` | Enviar um arquivo binário. |
| `GET /anexos/:id/arquivo` | Baixar; `?preview=1` permite visualização inline de imagem autorizada. |
| `DELETE /anexos/:id` | Excluir anexo permitido, com histórico. |
| `POST /chamados/:id/sugestao` | Recuperar evidências e gerar análise de recorrência. |
| `POST /sugestoes/:id/avaliacao` | Registrar `util: true` ou `false`. |
| `GET /notificacoes` | Histórico e contador do próprio usuário; status, pagina e limite. |
| `GET /notificacoes/:id` | Consultar a própria notificação ao abrir um aviso push. |
| `PATCH /notificacoes/:id` | Alternar leitura individual. |
| `PATCH /notificacoes/lidas` | Marcar como lidas até o último ID consultado. |
| `GET /tarefas/notificacoes` | Agendador com CRON_SECRET; não aceita sessão comum. |
| `GET /push/config` | Disponibilidade, chave pública e contagem de dispositivos da própria conta. |
| `POST /push/estado` | Conferir vínculo da própria inscrição. |
| `POST /push/inscricoes` | Vincular inscrição válida à própria conta. |
| `DELETE /push/inscricoes` | Revogar a própria inscrição. |
| `POST /push/teste` | Criar e tentar enviar o teste individual imediatamente; intervalo mínimo de um minuto. A resposta distingue aceitação pelo serviço, retentativa e envio não confirmado. |
| `GET /banco` | Catálogo e informações do banco. |
| `GET /banco/:table` | Consultar tabela permitida no escopo. |
| `GET /banco/export` | Exportar SQL de domínio. |

O upload de anexo usa `Content-Type: application/octet-stream` e o cabeçalho `X-File-Name` com o nome codificado por `encodeURIComponent`. O corpo é o arquivo, não um JSON.

### Peças solicitadas

| Método e rota | Função |
| --- | --- |
| `GET /chamados/:id/pecas` | Consultar itens do chamado no escopo interno autorizado. |
| `POST /chamados/:id/pecas` | Registrar `itens`, uma lista de objetos com `nome` e `quantidade`. |
| `DELETE /chamados/:id/pecas/:peca` | Remover item permitido, preservando o registro da ação no histórico. |

A escrita exige chamado ativo e responsabilidade, participação ou permissão de gestão. O nome tem de 1 a 200 caracteres; a quantidade deve ser um inteiro entre 1 e 1.000.000. São aceitos até 20 itens por envio e 100 registros por chamado. O registro não envia compras nem confirma uso ou recebimento de material.

### Portal e triagem

| Método e rota | Função |
| --- | --- |
| `GET /portal/bootstrap` | Locais, elevadores e solicitações da própria conta Cliente; acompanhamento e contatos profissionais da equipe atual quando autorizado. |
| `POST /portal/solicitacoes` | Enviar `elevador_id`, `titulo` e `descricao`. |
| `POST /portal/solicitacoes/:id/lembrete` | Registrar lembrete ainda permitido. |
| `GET /solicitacoes` | Caixa de triagem da gestão. |
| `POST /solicitacoes/:id/triagem` | Aceitar com título/descrição revisados, prioridade, prazo, classificação e técnico, ou retornar com justificativa. Preserva o relato e a abertura originais. |

Cliente é bloqueado nas rotas operacionais internas. São usados códigos de erro para dados inválidos (`400`), sessão ausente/expirada (`401`), ação proibida (`403`), recurso indisponível no escopo (`404`), conflito de revisão/estado (`409`), limite de envio (`413`) e limite de tentativas/lembretes (`429`).
