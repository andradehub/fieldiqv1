# FieldIQ

Gestão de chamados para empresas de manutenção de elevadores.

O FieldIQ reúne solicitações de clientes, atendimento em campo e acompanhamento da operação. Técnicos e supervisores trabalham por zona, registram o que aconteceu em cada equipamento e consultam o histórico para investigar problemas recorrentes. A interface foi pensada para o uso no celular, com acesso também pelo computador.

O projeto faz parte de um TCC. A demonstração usa dados fictícios e pode ser acessada pela [área da equipe](https://fieldiq-tcc.vercel.app) ou pelo [portal do cliente](https://fieldiq-tcc.vercel.app/cliente.html), com uma conta autorizada. Não é necessário ter conta na Vercel.

Para a apresentação, a tela de login oferece **Acessos de demonstração**: Técnico e Supervisor da Barra/Niterói, Administrativo / RH e Cliente. Selecione um perfil para entrar sem digitar senha; o Cliente segue para seu portal. Para trocar, saia da conta e escolha outro perfil. Esses acessos são compartilhados e permitem as ações do respectivo perfil sobre os dados fictícios.

**Branch padrão e de trabalho:** [desenvolvimento](https://github.com/andradehub/fieldiqv1/tree/desenvolvimento). A `main` preserva uma versão anterior; consulte as [alterações em revisão](https://github.com/andradehub/fieldiqv1/compare/main...desenvolvimento).

A demonstração publicada acompanha `desenvolvimento`, com a mesma base e o mesmo endereço. A [migração de nomes](docs/MIGRACAO-DE-NOMES.md) registra como os dados e as sessões foram conferidos.

## O que a aplicação oferece

- **Chamados e equipes:** prioridades A, B e C, responsável principal, participantes, histórico e anexos. A supervisão pode incluir técnicos da zona, inclusive antes de existir um responsável.
- **Atendimento em campo:** assumir, iniciar, pausar, retomar, concluir ou liberar o chamado, preservando autoria e horários. Sair do atendimento não exige encerrá-lo.
- **Gestão da operação:** indicadores de resolução, SLA e tempo médio, filtros por período, fila de atenção e consulta da carga das equipes.
- **Identificação de recorrências:** comparação com casos anteriores, referências ao histórico e sugestões para orientar a investigação técnica.
- **Portal do cliente:** abertura de solicitações, triagem pela supervisão, acompanhamento das etapas e contatos profissionais da equipe atribuída.
- **Peças solicitadas:** registro de vários itens com nome livre e quantidade, autor e horário. O encaminhamento para logística, compras e estoque fica para uma etapa futura.
- **Notificações:** central pelo sino, avisos de atribuição, equipe e prazos; Web Push opcional em dispositivos compatíveis.
- **Administração:** cadastro de usuários, cargos por perfil, vínculos de clientes, locais e equipamentos, consulta de dados e exportação de domínio.
- **Modo escuro:** disponível no login, no menu da equipe, em Meu perfil → Aparência e no portal do cliente. A escolha fica salva neste navegador e vale para as duas áreas. Sem escolha anterior, acompanha a aparência do dispositivo.

As telas, ações e restrições de cada recurso estão descritas em [Funcionalidades e permissões](docs/FUNCIONALIDADES.md).

## Perfis e zonas

Cada equipamento pertence a um local, e cada local pertence a uma zona. A API usa essa organização para limitar os dados e as ações de cada conta.

| Perfil | Acesso |
| --- | --- |
| Técnico | Chamados da própria zona, atendimentos sob sua responsabilidade ou participação e o próprio perfil detalhado. |
| Supervisor | Operação e triagem da própria zona, atribuição de responsáveis e gestão das equipes. Consulta contatos dos técnicos, sem editar usuários nem receber CPF ou login. |
| Administrativo / RH | Gestão de usuários, zonas, vínculos de clientes e operação de todas as zonas. |
| Cliente | Locais e equipamentos vinculados à conta e acompanhamento das solicitações que ela abriu. |

As permissões são verificadas no servidor em cada operação. Alterar os controles da tela não amplia o acesso da conta.

## Como funciona um atendimento

```mermaid
flowchart LR
  C[Cliente registra uma solicitação] --> T[Supervisão faz a triagem]
  T --> A[Chamado aberto]
  A --> E[Responsável e equipe]
  E --> I[Atendimento iniciado]
  I --> R[Solução registrada e chamado resolvido]
  A --> H[Histórico, prioridade e SLA]
  I --> H
  R --> H
```

Na triagem, o supervisor pode organizar o título e a descrição e definir criticidade, prazo e equipe. O relato original é preservado. O SLA considera a abertura original, mesmo quando há pausa, troca de responsável ou desatribuição.

O cliente acompanha o aceite, o início e a conclusão. Depois da triagem, consulta o responsável e a equipe atual, com telefone e e-mail profissionais. As notas internas, os anexos e os registros de peças permanecem restritos à operação.

## Identificação de recorrências

O sistema compara o relato com atendimentos anteriores da zona, considerando texto, componentes e equipamento. A análise usa normalização, TF-IDF e similaridade de cosseno, dando prioridade a casos do mesmo elevador. As referências permitem conferir de onde veio a indicação.

A sugestão serve como direcionamento. O técnico continua responsável pela avaliação completa do equipamento e pelas outras causas possíveis. Não há LLM ou diagnóstico automático confirmado, e as imagens anexadas não são interpretadas pelo mecanismo.

## Executar o projeto

É necessário ter Node.js 22 ou superior e npm.

```sh
git clone --branch desenvolvimento https://github.com/andradehub/fieldiqv1.git
cd fieldiqv1
npm ci
npm start
```

Abra [127.0.0.1:4173](http://127.0.0.1:4173) para a equipe ou [127.0.0.1:4173/cliente.html](http://127.0.0.1:4173/cliente.html) para o cliente. No Windows, o arquivo [INICIAR-FIELDIQ.cmd](INICIAR-FIELDIQ.cmd) também inicia a aplicação.

Sem `DATABASE_URL`, o servidor usa PostgreSQL embutido via PGlite e mantém a base em `.fieldiq/data`. A instalação demonstrativa nova contém 10 zonas, 51 contas fictícias, 25 locais, 46 elevadores e 177 chamados. Reiniciar preserva os registros.

Os [acessos da demonstração local](docs/DADOS-DEMONSTRACAO.md#contas-e-dados-de-demonstração), a execução na rede local e a configuração de PostgreSQL separado estão nos guias. A cópia instalada usa seu próprio ambiente; não recebe as credenciais do banco publicado.

## Arquitetura

```mermaid
flowchart LR
  E[Equipe de campo e administração] --> I[Interface interna]
  C[Cliente] --> P[Portal do cliente]
  I --> API[Node.js / Express]
  P --> API
  API --> DB[(PostgreSQL)]
  API --> R[Identificação de recorrências]
  DB --> R
```

HTML, CSS e JavaScript compõem a interface. A API Node.js/Express concentra autenticação, permissões e regras de negócio. O banco é PostgreSQL, com PGlite para execução local e `pg` para um serviço separado ou hospedado. A versão publicada utiliza Vercel e PostgreSQL remoto.

O [guia de arquitetura](docs/ARQUITETURA.md) reúne as linguagens, os módulos, as migrações e os relacionamentos do banco.

## Testes e verificações

```sh
node scripts/check-repository.mjs
npm run check
npm test
npm run build
```

Os testes de regras e API usam bases fictícias isoladas. As suítes de navegador verificam os fluxos e a adaptação das telas. As instruções e os limites de cada verificação estão em [Testes](docs/TESTES.md).

O GitHub Actions executa sintaxe, testes, build, links, auditoria de dependências e busca por segredos no Git, sem receber credenciais da hospedagem. O resultado dos checks só impede integrações quando as regras de proteção da branch exigem sua aprovação.

## Documentação

| Guia | Conteúdo |
| --- | --- |
| [Instalação](docs/INSTALACAO.md) | Configuração local, rede, variáveis de ambiente, publicação e solução de problemas. |
| [Funcionalidades](docs/FUNCIONALIDADES.md) | Telas, permissões, equipe, SLA, anexos, cliente e notificações. |
| [Arquitetura](docs/ARQUITETURA.md) | Tecnologias, organização do código, banco, diagramas e migrações. |
| [API](docs/API.md) | Rotas, autenticação, campos e códigos de resposta. |
| [Testes](docs/TESTES.md) | Comandos, suítes e cuidados para interpretar as evidências. |
| [Demonstração](docs/DADOS-DEMONSTRACAO.md) | Dados fictícios e acessos exclusivos da instalação local. |
| [Segurança e privacidade](docs/SEGURANCA-E-PRIVACIDADE.md) | Medidas implementadas e limites do protótipo. |
| [Proteção do repositório](docs/PROTECAO-DO-REPOSITORIO.md) | Verificações automáticas e configurações de GitHub/Vercel. |
| [Notificações](docs/NOTIFICACOES.md) e [Web Push](docs/PUSH-E-PUBLICACAO.md) | Eventos, envio, configuração e compatibilidade. |
| [Estado dos requisitos](docs/REVISAO-DE-REQUISITOS.md) | Recursos conferidos e pendências. |

## Escopo atual

O FieldIQ registra atendimentos e apoia a consulta do histórico; não comanda elevadores. A versão atual não oferece importação de bases externas, integração de compras/estoque ou interpretação automática de imagens. O agrupamento dos avisos acumulados ainda não integra a versão publicada.

Os dados e cenários de demonstração permitem testar o funcionamento. Redução de custos, materiais ou tempo de diagnóstico são objetivos que dependem de avaliação operacional posterior. A demonstração pública não representa uma implantação definitiva em uma empresa.

## Manutenção e segurança

Para contribuir, consulte [CONTRIBUTING.md](CONTRIBUTING.md). As alterações devem explicar o problema que motivou a mudança e como o resultado foi verificado. O [CHANGELOG](CHANGELOG.md) registra as entregas e seus motivos.

Falhas de segurança devem seguir o procedimento do [SECURITY.md](SECURITY.md). Credenciais, dados reais, sessões, banco local e backups ficam fora do repositório. As bibliotecas utilizadas estão relacionadas em [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
