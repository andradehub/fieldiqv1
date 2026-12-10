# Funcionalidades e permissões

## Aparência e modo escuro

O botão **Modo escuro** permite alternar entre os temas claro e escuro antes ou depois do login, sem mudar a conta. Na equipe, está no menu lateral (em **Mais** no celular) e em **Meu perfil → Aparência**. No portal do cliente, aparece na tela de login e no cabeçalho após entrar.

A preferência é salva apenas neste navegador, em `localStorage`, e compartilhada entre a área da equipe e o portal na mesma origem. Sem uma escolha salva, o aplicativo acompanha a aparência clara/escura do dispositivo. A escolha explícita prevalece sobre mudanças do sistema e sincroniza entre abas. Se o navegador bloquear o armazenamento, ainda é possível alternar durante a página aberta, sem garantir persistência.

O tema é aplicado antes das folhas de estilo para evitar a troca de cores após o carregamento. Formulários, tabelas, indicadores, gráficos, etiquetas, detalhes, notificações e anexos acompanham o tema, preservando as cores de identidade. A troca não reencontra os dados nem substitui os formulários abertos; textos em edição permanecem. O controle funciona por teclado e informa seu estado por `aria-pressed`. Essa opção não representa certificação integral de acessibilidade; as demais melhorias serão tratadas separadamente.

## Perfis, zonas e permissões

A cadeia de localização é **zona → local → elevador → chamado**. Cada técnico e supervisor pertence a uma zona. Capital e Interior são agrupamentos regionais; o limite de consulta operacional é a **zona**, não toda a região.

A API aplica a autorização em cada operação, inclusive nas consultas de anexos, recorrências e exportação. Esconder um botão na interface não é a única proteção.

| Operação | Técnico | Supervisor | Administrativo / RH | Cliente |
| --- | --- | --- | --- | --- |
| Consultar chamados e equipamentos | Própria zona. | Própria zona. | Todas as zonas. | Portal: elevadores vinculados e solicitações da própria conta. |
| Criar chamado interno | Não. | Própria zona. | Todas as zonas. | Envia uma solicitação para triagem. |
| Assumir chamado sem responsável | Para si, na própria zona. | Atribui um técnico pelo formulário. | Atribui um técnico pelo formulário. | Não. |
| Participar de atendimento | Própria conta, na mesma zona. | Gerencia participantes da zona. | Gerencia participantes de todas as zonas. | Não. |
| Editar detalhes e anexar evidências | Responsável ou participante autorizado de chamado aberto. | Própria zona. | Todas as zonas. | Sem acesso aos detalhes/anexos internos. |
| Iniciar e pausar trabalho | Próprio período, em chamado sob sua responsabilidade ou participação. | Pode operar o período do responsável principal. | Pode operar o período do responsável principal. | Não. |
| Concluir chamado | Somente o responsável principal. | Própria zona. | Todas as zonas. | Não. |
| Liberar responsabilidade | Somente o responsável principal. | Própria zona. | Todas as zonas. | Não. |
| Sair da equipe | Própria participação adicional. | Pode remover participantes da zona. | Pode remover participantes de todas as zonas. | Não. |
| Reabrir, cancelar e reatribuir | Não. | Própria zona. | Todas as zonas. | Não. |
| Cadastrar locais e elevadores | Não. | Própria zona. | Todas as zonas. | Não. |
| Cadastrar/editar técnicos | Não. | Somente consulta de contatos da própria zona, sem CPF ou login. | Todas as zonas. | Não. |
| Cadastrar/editar supervisores e transferir zonas | Não. | Não. | Sim. | Não. |
| Cadastrar clientes e vincular locais | Não. | Não. | Sim. | Não há cadastro público autônomo. |
| Fazer triagem das solicitações | Não. | Própria zona. | Todas as zonas. | Acompanha o retorno. |
| Consultar banco/exportar domínio | Não. | Própria zona. | Todas as zonas. | Não. |

O responsável técnico mantém a possibilidade de revisar descrição e solução de seu chamado resolvido; participantes adicionais deixam de ter edição quando ele é encerrado. Reabrir e cancelar continuam exclusivos da gestão.

## Funções de cada área

As áreas internas são exibidas conforme o perfil. O perfil detalhado é aberto pela Equipe de campo. O cliente usa outra interface.

| Área | Funções implementadas |
| --- | --- |
| **Visão geral** | Pendências, SLA cumprido, tempo médio e taxa de resolução; períodos de 7, 30 e 90 dias ou todo o histórico; evolução semanal; distribuição por status e zona; fila de atenção; carga da equipe; atalhos para chamados críticos, vencidos e sem responsável. |
| **Chamados** | Busca por número, título, descrição, equipamento e local; filtros de status, prioridade e classificação; recortes por técnico/participação, equipamento e prazo; paginação; cartões no celular; detalhes com abas Visão geral, Atendimento, Anexos, Peças solicitadas e Histórico. |
| **Meus chamados** | Técnico: responsabilidade ou participação. Supervisor: chamados da zona supervisionada. Busca, filtros, ordenação nos dois sentidos e paginação. |
| **Perfil do técnico** | Equipe de campo → Ver perfil: indicadores, chamados associados, trabalho registrado, busca, situação, paginação e acesso a detalhes/histórico/anexos autorizados. |
| **Novo chamado** | Cadastro em três etapas: identificação, detalhes e revisão; seleção do elevador, título, descrição, classificação, prioridade, prazo e técnico da zona do equipamento. |
| **Elevadores e locais** | Consulta, busca e filtros; cadastro de local e equipamento; código, fabricante, modelo, série e capacidade; vínculo do elevador ao local; acesso ao histórico de chamados do equipamento. |
| **Equipe de campo** | Colaboradores, cargos, zona, foto e situação; pendências, resolução e tempo médio individual; consulta dos chamados em que a pessoa é responsável ou participante. |
| **Gestão de usuários** | Administrativo: cadastro/edição, cargos por perfil, contatos, admissão, acesso, situação, zonas e vínculos de cliente; rascunhos na sessão. Supervisor: consulta somente leitura dos contatos dos técnicos da sua zona, sem CPF ou login. Ordenação por coluna, com ativos primeiro por padrão. |
| **Solicitações de clientes** | Caixa de entrada da área autorizada; relato, equipamento, cliente, abertura e lembretes; aceite com atribuição/prazo/prioridade ou retorno justificado; acesso ao chamado gerado. |
| **Banco de dados** | Catálogo permitido, quantidades, consulta de até 100 registros por tabela, busca nos registros exibidos, estrutura de colunas, esquema SQL, versão do banco e exportação de domínio. |
| **Meu perfil** | Informações profissionais, cargo, matrícula, zona e resumo de atuação; alteração de foto em PNG, JPEG ou WebP, de até 1,4 MB na interface. |

### Cadastro, cargos e rascunhos

O cadastro inclui nome, matrícula, perfil, cargo, CPF, e-mail comercial, telefone, admissão, login, senha e situação. Técnico/supervisor recebem uma zona; cliente recebe um ou mais locais vinculados.

- Cargo é **selecionado** conforme o perfil, incluindo Técnico de campo I/II/III e Estagiário de campo.
- Cargo descreve a função profissional; **perfil** determina as permissões.
- A pesquisa e a distinção entre cargos documentados no setor e nomenclaturas internas estão em [CARGOS-E-PORTAL.md](CARGOS-E-PORTAL.md).
- CPF usa verificação de dígitos e aparece mascarado na listagem; não há consulta à Receita.
- Matrícula não é alterada depois do cadastro. Login, CPF e e-mail possuem regras de unicidade quando informados.
- Novas senhas têm de 12 a 200 caracteres. Contas antigas de demonstração preservam sua senha local.
- Transferir, alterar perfil ou desativar um técnico exige resolver sua responsabilidade/participação em chamados pendentes.
- Mudanças de senha, perfil, zona ou desativação revogam as sessões da conta afetada.
- O último Administrativo ativo é protegido contra desativação ou remoção desse perfil.
- Administrativo é provisionado pelo comando de configuração inicial; não há promoção para esse perfil na tela.
- Cargos antigos podem ser mantidos ao editar sem mudar o perfil, preservando registros legados.

Cliques fora do cadastro e gestos de seleção de texto não fecham o diálogo. Fechar pelo botão ou usar Esc mantém o rascunho **em memória durante a sessão**, separado por novo cadastro e usuário em edição. Trocar o perfil preserva os demais campos. Salvar, descartar, sair da conta ou recarregar a página limpa o rascunho; CPF e senha não são persistidos em `localStorage`.

## Fluxo dos chamados e atendimento em equipe

Na Visão geral do chamado, supervisor/Administrativo pode selecionar um técnico ativo da zona mesmo quando ainda não existe responsável. O primeiro técnico se torna responsável principal; depois, a ação Adicionar à equipe inclui participantes sem trocar o responsável. Funciona em Aberto/Em andamento, registra autoria e horário no histórico e preserva abertura/SLA. Incluir alguém não inicia trabalho automaticamente.

Cabeçalhos de tabelas alternam ordenação crescente/decrescente; no celular/tablet, as tabelas em cartões têm seletores próprios. Chamados são ordenados antes da paginação.

### Estados e classificação

| Estado | Significado |
| --- | --- |
| `aberto` | Registrado e aguardando início ou nova atribuição. Pode ter responsável ou estar disponível para assumir. |
| `em_andamento` | Atendimento iniciado. Pode conter períodos ativos ou pausados. |
| `resolvido` | Encerrado com solução e data de resolução. |
| `cancelado` | Cancelado pela gestão; não entra na taxa de resolução. |

Prioridades: **A · Crítica**, **B · Média**, **C · Leve**. A migração 006 converte `critica`/`alta` em A, `media` em B e `baixa` em C, preservando chamados, datas e SLA. Classificações registradas: `obra_nova`, `mod_integral` e `mod_parcial`. O prazo de resolução é informado em horas, de 1 a 8.760.

### Ações

1. **Atribuir:** supervisor/Administrativo seleciona um técnico da zona do equipamento.
2. **Assumir chamado:** um técnico ativo da zona assume para si um registro sem responsável. Isso não inicia automaticamente o trabalho.
3. **Iniciar/retomar:** cria um período com horário do servidor e registra o primeiro início.
4. **Participar do atendimento:** outro técnico ativo da zona entra na equipe sem substituir o responsável principal.
5. **Pausar:** encerra somente o período de quem acionou e mantém sua responsabilidade/participação.
6. **Sair da equipe:** encerra a participação adicional e pausa seu período ativo; o histórico de trabalho permanece.
7. **Liberar chamado:** o responsável ou a gestão remove a responsabilidade, pausa todos os períodos ativos e deixa o chamado **Aberto**, sem concluir. Participantes adicionais continuam vinculados, com períodos pausados.
8. **Concluir:** o responsável principal ou a gestão registra a solução, fecha os períodos ativos da equipe e grava o encerramento.
9. **Reabrir/cancelar:** operação da gestão, com histórico; reabrir não troca a data de abertura nem renova o SLA.

O supervisor também pode escolher **Não atribuído** no formulário. Em um chamado aberto/em andamento, o servidor normaliza o status para Aberto. Registros encerrados precisam ser reabertos antes de trocar o responsável.

A Visão geral mostra o responsável principal e a equipe com nomes e cargos. Um estagiário de campo usa o perfil técnico e pode participar conforme as mesmas regras de zona; seu cargo não equivale a uma autorização técnica para procedimentos no equipamento.

Cada participante tem seus períodos. Duas pessoas trabalhando uma hora somam **duas horas de trabalho de equipe**, enquanto a duração do chamado avança uma hora. A equipe não duplica o chamado nos indicadores globais.

### Histórico e concorrência

Criação, alterações, mudanças de status, anexos, equipe e responsabilidade registram autoria e horário. Operações relacionadas usam transações. O campo `revisao` impede uma gravação antiga de sobrescrever outra atualização. Em conflito no detalhe, a interface recarrega o registro e preserva os textos em edição para conferência e nova tentativa.

## Tempos, SLA e indicadores

O SLA implementado é o **prazo de resolução em horas corridas**. Não há calendário comercial, suspensão de SLA em pausas ou contrato automático de resposta.

| Indicador | Cálculo/regra |
| --- | --- |
| Pendentes | Chamados com status Aberto ou Em andamento no recorte. |
| Tempo de resolução | Encerramento menos abertura; a média considera os resolvidos do recorte. |
| Trabalho da equipe | Soma dos períodos de cada participante, excluindo pausas. Períodos simultâneos de pessoas diferentes são somados. |
| SLA cumprido | Resolvidos até `abertura + sla_horas` divididos pelo total de resolvidos no recorte. |
| Fora do prazo | Pendentes que ultrapassaram o prazo; resolvidos atrasados continuam identificados como fora do prazo. |
| Taxa de resolução | Resolvidos divididos pelos chamados não cancelados no mesmo recorte. |
| Distribuição por zona | Quantidade de chamados no recorte e na área autorizada. |
| Indicadores individuais | Chamados associados à responsabilidade ou participação do colaborador. |

Quando não há denominador, a interface apresenta ausência de dados, sem fabricar percentual. O seletor de período recorta pela **data de abertura**. O gráfico usa aberturas e conclusões dos registros selecionados, com semana e ano para não misturar exercícios diferentes.

- Pausar, liberar, reatribuir ou reabrir não reinicia o SLA.
- O aceite de uma solicitação de cliente preserva sua abertura original.
- O painel e as listagens em repouso atualizam a cada 30 segundos.
- Contadores do detalhe avançam a cada segundo; a indicação de vencimento também muda com o detalhe aberto.
- Formulários abertos não são substituídos pela atualização automática.

A view `vw_chamados_metricas` fornece os valores a partir do banco. Não são exibidas métricas de disponibilidade física, MTBF ou custos sem os dados necessários.

## Anexos e visualização de imagens

A aba Anexos permite registrar evidências do atendimento.

| Regra | Implementação |
| --- | --- |
| Formatos | JPG/JPEG, PNG, WebP, PDF, TXT, CSV, DOCX e XLSX. |
| Limite individual | 2 MB por arquivo. |
| Limite do chamado | Até 20 arquivos e 20 MB no total. |
| Armazenamento | Conteúdo binário `bytea` no PostgreSQL; metadados, hash, autor e horário. |
| Acesso | Download/visualização autenticados e sujeitos ao escopo de zona. |
| Inclusão | Responsável, participante autorizado de chamado aberto ou gestão do escopo. |
| Exclusão | Técnico autorizado exclui somente arquivos enviados por ele; a gestão pode excluir no próprio escopo. |
| Imagens | Miniatura proporcional, visualização ampliada, zoom e rolagem; baixar é opcional. |
| Documentos | Disponíveis para download. |

O servidor verifica tamanho, extensão, assinatura/formato admitido e duplicidade. Inclusão e exclusão entram no histórico. Essa validação de formato não constitui um serviço de antivírus.

O cliente não acessa anexos internos. A identificação de recorrências usa textos de chamados; não lê fotos ou documentos automaticamente.

## Portal do cliente e triagem

O portal `/cliente.html` possui layout e dados próprios: locais vinculados, elevadores, solicitações pendentes, atendimentos concluídos e formulário de nova solicitação. Não mostra indicadores de funcionários ou diretório interno.

Cada solicitação possui **Acompanhar atendimento**, com aceite da triagem, início e conclusão, horários e número do chamado. O cliente identifica o responsável e os participantes atuais, com nome, cargo, telefone e e-mail profissionais cadastrados. Links abrem o discador ou o aplicativo de e-mail, sem envio automático. A consulta permanece restrita às solicitações da própria conta e aos locais vinculados, mesmo que outro representante possua acesso ao mesmo local. Remover um integrante retira seu contato da consulta seguinte. A atualização periódica preserva o acompanhamento aberto.

Na triagem, a gestão pode revisar título/descrição e definir prioridade A/B/C, SLA, classificação e responsável. Relato original e abertura são preservados. `titulo_triagem` e `descricao_triagem` guardam a versão apresentada ao cliente; anotações técnicas posteriores não são publicadas automaticamente. Diagnóstico, solução interna, anexos, CPF e login continuam privados. A prioridade também pode ser alterada posteriormente pela gestão, com histórico.

### Peças solicitadas

Os detalhes do chamado têm a aba **Peças solicitadas**, com nome livre e quantidade inteira positiva. Responsável, participantes e gestão podem adicionar vários itens em chamados ativos; demais consultas respeitam as permissões da zona. Adição/remoção registra autor e horário no histórico. Encerrados permitem somente consulta até reabertura. O registro não comprova compra, recebimento ou utilização nem envia pedidos à logística; essa integração é futura. A lista é interna, sem exposição ao cliente. A tabela integra catálogo e exportação de domínio por zona.

Migrações 010/011 acrescentam campos da triagem e tabela de peças sem recriar chamados. Etapa verificada com 57 testes de regras/API, sintaxe de 57 arquivos JavaScript, build e cinco scans axe de portal/peças em 320, 390, 834 e 1440 px, sem violações nos cenários. Capturas usam dados fictícios; emulação não substitui avaliação física.

O formulário de nova solicitação mantém espaçamento uniforme entre campos, aviso de encaminhamento e botão de envio. No celular, o botão usa a largura disponível para facilitar o toque.

### Cadastro e vínculo

O Administrativo cria o perfil Cliente na Gestão de usuários e marca os locais autorizados. Não há cadastro público. A conta pode estar vinculada a mais de um local, inclusive em zonas diferentes. O cliente acompanha solicitações **da própria conta**, dentro dos locais atualmente vinculados.

### Fluxo

1. O cliente escolhe um elevador vinculado e informa título e descrição.
2. O servidor grava `aberto_em` e o estado `aguardando_triagem`.
3. A solicitação aparece na caixa do supervisor da zona e do Administrativo.
4. A gestão aceita e define técnico, prioridade, classificação e SLA, ou retorna ao cliente com justificativa.
5. O aceite cria um único chamado e mantém o horário original de abertura da solicitação.
6. O portal acompanha o status do chamado e seus horários de aceite/conclusão.

Estados da solicitação: `aguardando_triagem`, `aceita` e `recusada`. O cliente não escolhe a equipe, o prazo nem a prioridade interna.

### Lembretes

Enquanto aguarda triagem, o cliente pode usar **Lembrar a empresa**, com intervalo mínimo de uma hora por solicitação. O sistema registra o lembrete e exibe quantidade e último horário na fila interna. Depois da triagem, a ação deixa de estar disponível.

Os lembretes do cliente são registrados internamente. A gestão pode recebê-los também por Web Push quando configurado e autorizado no dispositivo; não há envio de e-mail, WhatsApp ou SMS.

## Identificação de recorrências

O recurso consulta chamados anteriores da zona autorizada para direcionar a investigação de sintomas recorrentes. O exemplo inicial é o chamado **#5**, do elevador **BAR-001**, com quatro ocorrências anteriores semelhantes.

1. Recupera registros anteriores à abertura do chamado, dentro da zona autorizada.
2. Normaliza os textos e usa TF-IDF, similaridade de cosseno e termos de componentes.
3. Prioriza o mesmo elevador, distinguindo casos de outros equipamentos.
4. Exibe recorrências, intervalo médio, soluções anteriores e referências aos chamados utilizados.
5. Persiste a sugestão e recebe avaliação de utilidade de usuários autorizados.

A indicação é apenas um direcionamento: o técnico deve avaliar o equipamento e as outras causas possíveis. Similaridade não confirma diagnóstico; repetição de uma solução não comprova eficácia ou redução de custos. Sem histórico suficiente, o sistema informa essa limitação.

A versão atual funciona **sem LLM, chave externa ou envio de textos a um provedor generativo**. O complemento opcional anterior foi removido. Variáveis antigas de provedor não o reativam. Nomes históricos como `sugestoes_ia` e `avaliacoes_ia` permanecem para preservar os registros existentes. Implementação: [server/ai.mjs](../server/ai.mjs).

## Central de notificações

Sino no topo e nos detalhes do chamado, painel lateral no computador e tela completa no celular. Contador de não lidas, histórico persistente, filtros, paginação e leitura individual/coletiva. Avisos breves pessoais/críticos são silenciosos. A central preserva o atendimento aberto e isola destinatário, perfil e zona.

Atribuição, equipe, liberação, solicitações e lembretes dos clientes geram notificações na transação da ação. Assumir gera confirmação imediata; o servidor local avalia SLA a cada minuto, com avisos em 75% e no vencimento, sem repetir por destinatário/prazo/etapa. Agendamento externo exige configuração própria pela rota protegida. Consulte [Notificações](NOTIFICACOES.md).

Web Push implementado em **Meu perfil → Notificações no celular**, com ativação explícita, mensagem genérica e silenciosa, fila persistente, retentativas e revogação. Não exibe cliente, endereço ou descrição na tela bloqueada. Precisa de HTTPS, chaves VAPID do servidor, rotina de envio e permissão do navegador; no iPhone/iPad, instalação na tela inicial em versão compatível. HTTP por IP da rede local oferece a central, mas não ativa push móvel. [Configuração e limites do push](PUSH-E-PUBLICACAO.md).
