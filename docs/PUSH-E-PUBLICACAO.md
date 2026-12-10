# Web Push: configuração e validação

O código de inscrição, envio e recebimento está implementado. A prévia HTTPS com Neon confirmou VAPID, preferências e rotina autenticada. Em 30/11/2026, uma execução manual processou 25 entregas, com 24 aceitas pelo serviço real de push. Isso não comprova a exibição no iPhone: o responsável informou que o teste não apareceu. O diagnóstico encontrou zero dispositivos ativos na conta do técnico utilizada. A central pelo sino funciona independentemente do push.

## Estado da implementação

| Parte | Estado verificável |
| --- | --- |
| Central, eventos, histórico e isolamento | Implementados e testados. |
| SLA em 75% e vencimento, sem duplicação | Implementado e testado; a avaliação não modifica o prazo. |
| Inscrição, cifra, envio e revogação push | Implementados; serviço externo já aceitou envios reais. |
| Enviar teste | Tenta imediatamente apenas o novo teste da própria conta, depois do commit. Informa aceitação pelo serviço, retentativa pendente ou envio não confirmado. |
| Agendamento na hospedagem | Declarado em `vercel.json`, com Vercel Schedules a cada 15 minutos. Em Preview começa inativo: exige ativação e conferência no histórico. Configuração publicada não comprova execução automática. |
| Recebimento, abertura e revogação no iPhone físico | Pendente de nova ativação e conferência conjunta no aparelho. |

## Servidor

1. Publique a aplicação em HTTPS com PostgreSQL persistente. A Vercel não deve usar PGlite no disco efêmero da função. Configure a conexão privada, TLS e a senha da demonstração conforme o README.
2. Gere um par VAPID uma única vez, com contato de responsabilidade pelo serviço:

   ```powershell
   npm run push:keys -- --contato=mailto:seu-email@seu-dominio.com
   ```

   O comando cria `.fieldiq/push-vapid.json`, ignorado pelo Git. Não imprime nem substitui chaves existentes. O servidor local lê esse arquivo na inicialização. Não envie o arquivo ao chat ou repositório.
3. Na hospedagem, configure `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` e `VAPID_SUBJECT` no ambiente privado do servidor. O arquivo local contém `publicKey`, `privateKey` e `subject`, respectivamente. Use o mesmo par em todas as instâncias; a chave privada nunca integra o build do frontend. Rotacionar o par exige reativação nos dispositivos.
4. Em execução local permanente, a rotina roda a cada minuto. Na Vercel, o `vercel.json` declara o schedule `notificacoes`, com `*/15 * * * *`, timezone `America/Sao_Paulo`, jitter de 15 minutos e `GET /api/tarefas/notificacoes`. Configure `CRON_SECRET` privado e aleatório, com pelo menos 32 caracteres. A plataforma o envia em `Authorization: Bearer ...`. Sessão comum e cabeçalhos de cron não substituem esse segredo. Respostas da rotina não são armazenadas em cache.

### Ativar e conferir na Vercel

Em uma renomeação de branch, confirme primeiro que o novo deploy utiliza a base de dados esperada e reconhece as sessões existentes. A integração do Neon pode criar uma base isolada para uma nova branch de Preview. Não ative um segundo agendamento nem retire o anterior antes dessa conferência. Veja [Migração de nomes](MIGRACAO-DE-NOMES.md).

1. Aguarde o deploy da branch `desenvolvimento` ficar Ready.
2. Abra o projeto `andradehub-fieldiqv1` → **Schedules** → **Preview** → branch `desenvolvimento`.
3. Abra `notificacoes` e use **Run Schedule**. Confira sucesso no histórico e o log `FieldIQ: rotina de notificações concluída`, que contém somente contadores.
4. No menu do schedule, escolha **Enable** para manter a cadência. Em Preview, schedules novos começam inativos; a ativação é configuração da plataforma e é preservada nos próximos deploys da mesma branch. Habilitações temporárias expiram.
5. Confira uma execução pela cadência, sem botão, navegador ou servidor local aberto. GET manual autenticado prova a rotina, mas não o agendamento.

**Vercel Schedules** é um recurso beta distinto do cron legado diário. Limites consultados em 30/11/2026: Hobby permite intervalo mínimo de 15 minutos, jitter de 15 minutos e até 5.000 execuções por período de cobrança, compartilhadas pela equipe e incluindo invocações manuais. Uma agenda corresponde a até 2.976 disparos em 31 dias. Outras agendas e os limites de funções/banco também contam. Não foi contratado plano pago.

O aviso é criado na avaliação seguinte ao marco: atingir 75% do SLA não promete notificação no segundo exato. Cadência e jitter podem somar cerca de 30 minutos de espera em condições normais, além de atrasos do serviço/fila; não há garantia de prazo máximo de entrega. Falhas de path não são repetidas pelo scheduler; a execução seguinte processa o trabalho pendente. Alertas mais rápidos exigem outro agendador ou plano compatível e nova validação.

Cada execução avalia até 500 chamados candidatos e processa até 25 entregas, com cinco envios simultâneos. Dimensione o agendamento e acompanhe o volume; não existe garantia de entrega instantânea. A rota não aceita uma sessão comum como autorização. A execução não depende de o técnico deixar o aplicativo aberto.

## Dispositivo

Em **Meu perfil → Notificações no celular**, clique em **Ativar neste dispositivo** e aceite a permissão do navegador. A aplicação não pede essa permissão automaticamente ao carregar. O iPhone/iPad precisa de versão compatível e aplicação adicionada à tela inicial. O HTTP por IP da rede local não oferece o contexto seguro necessário. A interface explica a indisponibilidade e mantém a central utilizável.

Com a inscrição ativa, **Enviar teste** cria uma notificação individual, limitada a uma solicitação por minuto, e tenta enviar esse registro imediatamente. Não dispara a fila antiga nem eventos de outras contas. A interface informa se o serviço aceitou, se a retentativa aguarda a rotina ou se não houve confirmação e é necessário reativar. Aceitação e estado `enviado` não comprovam exibição no aparelho. Permissões, conectividade e políticas do sistema operacional influenciam a entrega.

No iPhone, entre pelo ícone instalado de `https://fieldiq-tcc.vercel.app`, abra **Meu perfil → Notificações no celular**, ative e confirme **Ativadas**. Use **Enviar teste**, registre a mensagem obtida e confira a Central de Notificações do iOS/tela bloqueada. Troca de senha ou logout exigem nova ativação, mesmo que o ícone continue instalado. Confira também a permissão do FieldIQ nas configurações do iPhone. Inscrições de outro hostname não são transferidas automaticamente.

**Desativar neste dispositivo** remove a inscrição e seu vínculo local. Logout também revoga e limpa avisos desse dispositivo; alteração de senha, perfil, zona ou desativação da conta revoga todas as inscrições da conta. Uma conta pode ter até dez dispositivos. A central persistente continua disponível ao voltar a entrar.

## Privacidade e integridade

O corpo é cifrado por `web-push` e contém somente ID da notificação, vínculo opaco, título FieldIQ e mensagem genérica. Não inclui nome, CPF, cliente, endereço, descrição ou solução. O service worker confere o vínculo do dispositivo, usa título/texto genéricos e abre somente o destino interno autorizado. O servidor verifica sessão, perfil e zona novamente para exibir os detalhes. O vínculo opaco em IndexedDB não contém senha ou token de sessão.

O service worker não intercepta navegação nem guarda páginas/API em cache. As inscrições aceitam apenas HTTPS de provedores permitidos e chaves válidas; redirecionamentos são bloqueados e há prazo total por envio. Endpoints, chaves de inscrição, fila e VAPID privado não são expostos pelo catálogo operacional ou exportação de domínio.

Só eventos novos após ativação entram na fila. Ações próprias não produzem push redundante, exceto o teste solicitado. Leituras, perda de autorização, encerramento de SLA e alertas com prazo alterado cancelam entregas pendentes obsoletas. Há retentativas limitadas para falhas temporárias e remoção de inscrições expiradas. A unicidade é por notificação/dispositivo; uma falha entre aceitação e confirmação pode causar reenvio. A tag nativa identifica o mesmo aviso, sem nova sinalização sonora.

## Verificações reproduzíveis

`npm test` verifica propriedade da inscrição, isolamento, privacidade, criptografia do transporte, filas, retentativas, expiração e revogação de credenciais. `node test/browser-push.mjs` usa service worker real e simula permissão, inscrição e entrega: testa ativação por clique, vínculo, conteúdo genérico, abertura autorizada, preservação de formulário e logout. Não contata o provedor de push.

Banco remoto, perfis, preferências e transporte real foram verificados na prévia. Ainda precisam de validação: ativação/execução recorrente do schedule, produção definitiva e recepção/abertura em Android e iPhone físicos, inclusive depois do logout e da troca de conta. O primeiro aparelho indicado é iPhone: abra [fieldiq-tcc.vercel.app](https://fieldiq-tcc.vercel.app) no Safari → Adicionar à Tela de Início → abrir pelo ícone → entrar → permitir avisos no perfil. Esse alias dispensa autenticação da Vercel. Permissão e inscrição push pertencem à origem; a troca de senha dos dois acessos compartilháveis revogou suas inscrições/sessões anteriores.

## Referências

- [Vercel Schedules — configuração](https://vercel.com/docs/schedules/configuration).
- [Vercel Schedules — limites do Hobby](https://vercel.com/docs/schedules/limits).
- [Vercel Schedules — ativação e histórico](https://vercel.com/docs/schedules/manage).
- [Vercel Schedules — autenticação e execuções](https://vercel.com/docs/schedules/handle-runs).

- [MDN — Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API).
- [MDN — Notification.requestPermission](https://developer.mozilla.org/en-US/docs/Web/API/Notification/requestPermission_static).
- [WebKit — Web Push no iOS/iPadOS](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/).
- [Biblioteca web-push](https://github.com/web-push-libs/web-push).

As limitações de publicação em acompanhamento estão na [revisão de requisitos](REVISAO-DE-REQUISITOS.md).
